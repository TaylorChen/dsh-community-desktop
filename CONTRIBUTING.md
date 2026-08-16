# 参与贡献

感谢参与 DSH Community Desktop。项目目标是把 DeepSeek Harness 完整、易用地封装为 macOS 桌面应用，范围仅限打包、平台适配、稳定性、安全性和发布工程；不在桌面壳中另造 Harness 已有功能。

## 开发环境

- Apple Silicon Mac
- macOS 12 或更高版本
- Node.js 22.12.0 或更高版本

```bash
npm ci
npm run audit
npm run check
npm start
```

## 提交变更

1. 一个变更只解决一个明确问题，避免无关重构和批量格式化。
2. 不提交 API Key、证书、密码、工作区数据、日志或发布产物。
3. 上游 Harness 版本必须精确固定；升级时同步更新 README、CHANGELOG 和第三方许可证声明。
4. 涉及用户可观察行为的变更，应说明验证场景；涉及发布的变更，还应运行 `npm run build:mac`。
5. 正式发布必须使用 `npm run release:mac`，并满足签名与 Apple notarization 要求。

安全漏洞不要通过公开 Issue 报告，请遵循 [SECURITY.md](SECURITY.md)。
