# 代码库说明

## 目标与边界

本项目是 DeepSeek Harness Web profile 的非官方 macOS 桌面壳。桌面层只负责选择工作目录、启动和停止 Harness、加载本地 Web 界面及构建发布，不复制或裁剪上游业务功能。

## 运行链路

1. Electron 从 `main.js` 启动并获取单实例锁。
2. 首次运行选择工作目录，配置写入 Electron `userData/config.json`。
3. 桌面壳以 Electron 内置 Node 启动 `@deepseek-ai/dsh/lib/bin.js web --port 0`。
4. Harness 数据通过 `DSH_HOME` 保存到 `userData/harness/`。
5. 桌面窗口加载 Harness 输出的本地 URL；窗口或 Harness 退出时同步结束另一进程。

## 关键文件

- `main.js`：桌面生命周期与 Harness 子进程管理。
- `package.json`：固定依赖版本、Bundle ID 与 electron-builder 配置。
- `scripts/release-macos.mjs`：正式签名、公证构建与校验和生成。
- `docs/RELEASE.md`：人工发布门禁和真机验收。
- `THIRD_PARTY_NOTICES.md`、`licenses/`：分发许可证清单。

## 验证边界

`npm run build:mac` 产生的未签名候选只能用于本地验证。公开正式版本必须通过 `npm run release:mac`、Gatekeeper 检查和另一台 Apple Silicon Mac 的完整 Harness 功能验收。
