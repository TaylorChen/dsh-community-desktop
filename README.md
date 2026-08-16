# DSH Community Desktop

将 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web profile 打包为易安装的 macOS 桌面应用。桌面壳只负责启动、持久化和承载上游 Harness，不重写、不裁剪、也不增加额外产品功能。

> 本项目是由社区维护的非官方 macOS 桌面封装，与 DeepSeek 官方无隶属、合作、授权或背书关系。DeepSeek Harness、DeepSeek 及相关商标归其权利人所有。

## 支持范围

- Apple Silicon (`arm64`)
- macOS 12 及以上
- 内置 `@deepseek-ai/dsh 0.1.0-rc.6`
- Harness 官方 Web profile 的完整插件树，包括会话、模型、权限、Skills、MCP、Subagent、Jobs、Goal、Plan、Workflow、文件系统、Web 与终端工具

首次启动时选择默认工作目录。桌面端配置、会话和插件数据保存在：

```text
~/Library/Application Support/DSH Community Desktop/
```

## 本地开发

要求 Node.js 22.12.0 或更高版本。

```bash
npm ci
npm run audit
npm run check
npm start
```

## 构建 macOS 候选包

```bash
npm run build:mac
```

产物位于 `release/`，包含 Apple Silicon 的 DMG 和 ZIP。该命令允许生成本地未公证候选，用于内部验证。

## 正式版本发布

```bash
npm run release:mac
```

正式发布命令要求本机存在 `Developer ID Application` 证书，并已配置一种 Apple notarization 认证方式；条件不满足时会直接失败。详细流程见 [docs/RELEASE.md](docs/RELEASE.md)。

## 上游关系

本项目遵循 DeepSeek Harness 的 MIT License。应用使用独立设计的社区版图标，不使用 DeepSeek 官方标识；桌面壳自身不修改 Harness 功能。

## 开源与安全

- 项目自身按 [MIT License](LICENSE) 开源。
- 上游及随包组件的许可证见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
- 参与开发前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 安全问题请按 [SECURITY.md](SECURITY.md) 私下报告，不要先公开漏洞细节。
