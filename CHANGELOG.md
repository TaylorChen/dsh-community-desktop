# Changelog

## 0.1.0 - 2026-08-16

- 首个 macOS Apple Silicon 桌面版本。
- 内置 DeepSeek Harness `0.1.0-rc.6` 完整 Web profile。
- 首次启动选择默认工作目录。
- 独立保存桌面端 profiles、会话、插件与设置数据。
- 限制为单实例运行，避免多套 Harness 并发写入同一数据目录。
- 使用 DSH Community Desktop 社区品牌、独立应用图标和 `com.navidid.dsh-community-desktop` Bundle ID。
- 提供 macOS DMG 与 ZIP 构建配置。
- 正式发布前强制检查 Developer ID 签名证书和 Apple notarization 认证。
- Electron 升级至 `43.4.0`，完整依赖审计无已知漏洞。
- 适配 Electron 43 内置 Node 对 Harness HMR 所需的 `--expose-internals` 启动参数。
- 采用带 macOS 圆角轮廓的青蓝紫三色交织结社区图标，表达 Harness 的连接、编排与可组合能力。
- 修复打包器遗漏 Harness peer/runtime 包的问题，并新增打包后依赖闭包检查。
- 补齐 MIT License、第三方许可证声明、贡献指南、安全策略与 macOS CI。
