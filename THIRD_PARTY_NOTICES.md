# Third-party notices

DSH Community Desktop 会把上游 DeepSeek Harness、Electron 及其运行时依赖一同分发。各组件仍由其各自许可证约束。

## 直接组件

| 组件 | 版本 | 许可证 | 来源 |
| --- | --- | --- | --- |
| DeepSeek Harness (`@deepseek-ai/dsh`) | `0.1.0-rc.6` | MIT | <https://github.com/deepseek-ai/deepseek-harness> |
| Electron | `43.4.0` | MIT | <https://github.com/electron/electron> |
| sharp/libvips macOS arm64 runtime | `1.3.2` | Apache-2.0、BSD、GPL-3.0、LGPL-3.0、MIT 等，按所含库分别适用 | <https://github.com/lovell/sharp-libvips> |

对应许可证副本：

- [DeepSeek Harness MIT](licenses/DeepSeek-Harness-MIT.txt)
- [Electron MIT](licenses/Electron-MIT.txt)
- [GNU GPL 3.0](licenses/GPL-3.0.txt)
- [GNU LGPL 3.0](licenses/LGPL-3.0.txt)

## 随包依赖

应用使用未压缩的 Electron 资源布局（`asar: false`）。npm 依赖随其原始 `package.json`、`LICENSE`、`LICENCE`、`COPYING` 或 `NOTICE` 文件一同进入应用资源目录；Electron 自身的 Chromium 等第三方声明由 Electron Framework 随包提供。`sharp-libvips` 的精确库版本与许可证清单位于其随包 `README.md` 和 `versions.json`。

本文件用于汇总主要分发组件，不替代各组件自带的许可证文本。发布前如升级上游或 Electron，必须同步复核并更新本文件。
