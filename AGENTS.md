# AGENTS.md

## 项目范围

DSH Community Desktop 是 DeepSeek Harness 的非官方社区版 macOS 桌面封装。只做打包、macOS 适配、稳定性、安全性和发布工程；必须保留上游 Harness 的完整功能，不在桌面壳中新增独立产品功能。

## 固定标识

- npm/repository name: `dsh-community-desktop`
- product name: `DSH Community Desktop`
- Bundle ID: `com.navidid.dsh-community-desktop`
- target: macOS Apple Silicon (`arm64`)

## 验证命令

```bash
npm ci
npm run audit
npm run check
npm run build:mac
```

正式发布只能执行 `npm run release:mac`，且必须完成 Developer ID 签名和 Apple notarization。依赖升级时同步维护 README、CHANGELOG、`THIRD_PARTY_NOTICES.md` 和 `licenses/`。
