# 字体与第三方组件说明

## 应用中使用的开源字体

「便利贴」通过 jsDelivr CDN 按需加载以下开源字体。应用在离线状态下可正常编辑和保存，界面会自动回退到系统字体；导出图片/PDF 时，使用当前设备实际可用的字体，因此不同设备的字形可能略有差异。

| 字体 | 用途 | 来源 | 许可证 |
| --- | --- | --- | --- |
| Noto Sans SC（思源黑体） | 便利贴正文默认字体与界面文字 | [@fontsource/noto-sans-sc](https://github.com/fontsource/fontsource/tree/main/packages/noto-sans-sc) | SIL Open Font License 1.1 |
| Noto Serif SC（思源宋体） | 便利贴正文（宋体风格） | [@fontsource/noto-serif-sc](https://github.com/fontsource/fontsource/tree/main/packages/noto-serif-sc) | SIL Open Font License 1.1 |
| Ma Shan Zheng（马善政） | 便利贴手写字体 | [@fontsource/ma-shan-zheng](https://github.com/fontsource/fontsource/tree/main/packages/ma-shan-zheng) | SIL Open Font License 1.1 |
| ZCOOL KuaiLe（站酷快乐体） | 便利贴装饰字体 | [@fontsource/zcool-kuaile](https://github.com/fontsource/fontsource/tree/main/packages/zcool-kuaile) | SIL Open Font License 1.1 |
| LXGW WenKai（霞鹜文楷） | 便利贴正文（楷体风格） | [lxgw-wenkai-webfont](https://github.com/lxgw/LxgwWenKai) | SIL Open Font License 1.1 |
| ZCOOL QingKe HuangYou（站酷黄油体） | 便利贴标题与强调 | [@fontsource/zcool-qingke-huangyou](https://github.com/fontsource/fontsource/tree/main/packages/zcool-qingke-huangyou) | SIL Open Font License 1.1 |
| ZCOOL XiaoWei（站酷小薇体） | 便利贴正文（宋体风格） | [@fontsource/zcool-xiaowei](https://github.com/fontsource/fontsource/tree/main/packages/zcool-xiaowei) | SIL Open Font License 1.1 |
| Long Cang（龙藏体） | 便利贴手写字体 | [@fontsource/long-cang](https://github.com/fontsource/fontsource/tree/main/packages/long-cang) | SIL Open Font License 1.1 |
| Liu Jian Mao Cao（刘建毛草） | 便利贴手写字体 | [@fontsource/liu-jian-mao-cao](https://github.com/fontsource/fontsource/tree/main/packages/liu-jian-mao-cao) | SIL Open Font License 1.1 |

字体版权归各自作者所有。完整许可证文本随各字体包分发，可在上述来源的 `LICENSE` / `OFL.txt` 文件中查看。应用不修改字体文件，不将字体作为独立商品销售。

## 网络请求说明

应用仅在渲染需要时向 `cdn.jsdelivr.net` 请求字体 CSS 与字体文件。除此之外，笔记内容、项目文件、设备码和许可证均不会上传到任何服务器。若你希望完全断网使用，请在首次打开应用后断开网络，应用会自动使用系统字体回退。

## 其他第三方组件

- Tauri 2 / Rust 标准生态：应用桌面运行时，遵循 Apache-2.0 / MIT 等上游许可证。
- Ed25519 签名验证：Rust `ed25519-dalek` 与 Node.js `crypto`，用于离线许可证校验。
- 商品介绍页为静态页面，不使用统计或追踪脚本。

如需离线字体版本或去除 CDN 请求，可在构建前将字体文件下载到 `web/assets/fonts/` 并改为本地 CSS 引用；这会增加安装包体积，但可实现完全零外部请求。
