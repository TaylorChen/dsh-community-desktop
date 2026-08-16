const { app, BrowserWindow, dialog } = require('electron')
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')

const DSH_BIN = require.resolve('@deepseek-ai/dsh/lib/bin.js')
const STARTUP_TIMEOUT = 60_000

let harness = null
let win = null

const configPath = () => path.join(app.getPath('userData'), 'config.json')
const harnessHome = () => path.join(app.getPath('userData'), 'harness')

function readWorkspace() {
  try {
    return JSON.parse(fs.readFileSync(configPath(), 'utf8')).workspace
  } catch {
    return null
  }
}

function writeWorkspace(workspace) {
  fs.writeFileSync(configPath(), JSON.stringify({ workspace }, null, 2))
}

async function pickWorkspace() {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    title: '选择默认工作目录',
    message: 'dsh 会以该目录作为默认文件系统位置',
    properties: ['openDirectory', 'createDirectory'],
  })
  return canceled ? null : filePaths[0]
}

// 以 Electron 内置的 Node 运行 dsh，解析它打印的 URL。
function startHarness(cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['--expose-internals', DSH_BIN, 'web', '--port', '0'], {
      cwd,
      env: {
        ...process.env,
        DSH_HOME: harnessHome(),
        ELECTRON_RUN_AS_NODE: '1',
      },
    })

    let out = ''
    const onData = (chunk) => {
      out += chunk
      const match = out.match(/https?:\/\/\S+/)
      if (!match) return
      cleanup()
      resolve({ child, url: match[0] })
    }
    const onExit = (code) => {
      cleanup()
      reject(new Error(`dsh 启动前退出，code=${code}\n${out}`))
    }
    const onError = (error) => {
      cleanup()
      reject(new Error(`dsh 进程启动失败：${error.message}`, { cause: error }))
    }
    const timer = setTimeout(() => {
      cleanup()
      child.kill('SIGTERM')
      reject(new Error(`dsh 未在 ${STARTUP_TIMEOUT / 1000}s 内打印 URL\n${out}`))
    }, STARTUP_TIMEOUT)
    function cleanup() {
      clearTimeout(timer)
      child.stdout.off('data', onData)
      child.off('exit', onExit)
      child.off('error', onError)
    }

    child.stdout.setEncoding('utf8')
    child.stdout.on('data', onData)
    child.stderr.setEncoding('utf8')
    child.stderr.on('data', (d) => {
      out += d
      process.stderr.write(`[dsh] ${d}`)
    })
    child.on('exit', onExit)
    child.on('error', onError)
  })
}

const gotSingleInstanceLock = app.requestSingleInstanceLock()

if (!gotSingleInstanceLock) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (!win) return
    if (win.isMinimized()) win.restore()
    win.focus()
  })

  app.whenReady().then(async () => {
  app.setName('DSH Community Desktop')

  let workspace = readWorkspace()
  if (!workspace || !fs.existsSync(workspace)) {
    workspace = await pickWorkspace()
    if (!workspace) return app.quit()
    writeWorkspace(workspace)
  }

  let url
  try {
    ;({ child: harness, url } = await startHarness(workspace))
  } catch (error) {
    dialog.showErrorBox('dsh 启动失败', String(error.message ?? error))
    return app.quit()
  }

  harness.on('exit', () => app.quit())

  win = new BrowserWindow({
    width: 1440,
    height: 900,
    title: 'DSH Community Desktop',
    backgroundColor: '#1a1a1a',
  })
  win.loadURL(url)
  })

  app.on('window-all-closed', () => app.quit())
  app.on('before-quit', () => harness?.kill('SIGTERM'))
}
