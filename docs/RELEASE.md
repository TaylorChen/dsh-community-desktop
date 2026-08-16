# macOS 版本发布

## 发布边界

- 只发布 Apple Silicon (`arm64`)。
- `package.json` 的桌面端版本与内置 `@deepseek-ai/dsh` 版本分别管理。
- `npm run build:mac` 仅用于本地候选验证；对外发布必须使用 `npm run release:mac`。
- 没有 Developer ID 签名与 Apple notarization 的产物不得标记为正式发布。

## 发布前检查

1. 更新并确认 `package.json` 的 `version`。
2. 明确升级并固定 `@deepseek-ai/dsh` 版本，禁止自动漂移。
3. 执行 `npm ci`。
4. 执行 `npm run audit`，完整依赖树不得包含高危或严重漏洞。Electron 虽属于构建依赖，但会进入最终应用，不得用 `--omit=dev` 排除。
5. 执行 `npm run check`。
6. 执行 `npm run check:package`，确认 Harness 的完整运行时依赖闭包已进入 `.app`。
7. 确认 `LICENSE`、`THIRD_PARTY_NOTICES.md` 与 `licenses/` 已包含在 `.app/Contents/Resources/app/`。
8. 安装 `Developer ID Application` 证书。
9. 配置以下任意一种 notarization 认证方式：
   - `APPLE_API_KEY`、`APPLE_API_KEY_ID`、`APPLE_API_ISSUER`
   - `APPLE_ID`、`APPLE_APP_SPECIFIC_PASSWORD`、`APPLE_TEAM_ID`
   - `APPLE_KEYCHAIN`、`APPLE_KEYCHAIN_PROFILE`

不要把证书、密码、API Key 或其他凭据写入仓库。

## 构建与验证

```bash
npm run release:mac
```

命令会生成并验证：

- `release/DSH-Community-Desktop-<version>-arm64.dmg`
- `release/DSH-Community-Desktop-<version>-arm64.zip`
- `release/SHA256SUMS`

发布前还要在一台未参与构建的 Apple Silicon Mac 上完成：

1. 下载 DMG 并核对 SHA-256。
2. 拖入 `/Applications`。
3. 直接双击启动，确认没有 Gatekeeper 警告。
4. 选择工作目录。
5. 配置一个测试模型并创建会话。
6. 分别验证文件读取、文件写入、Bash、Web、Skill、Subagent、Jobs 和会话恢复。
7. 退出应用，确认 Harness 子进程同步退出。

## 发布说明

发布说明至少包含桌面端版本、内置 Harness 版本、支持的 macOS/CPU、SHA-256、主要变化、已知限制和上游许可证链接。
