# AIxLab 爱可思实验室主页

2026-11-13 · 实验室主页

以杨凌霄个人主页为主要视觉依据，采用白底、蓝色链接、左侧实验室信息和右侧学术内容。SRLab 的参考仅用于栏目组织。无需框架、安装依赖或构建步骤。

## 预览

直接打开 `index.html` 即可浏览。也可以在本目录运行：

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

随后访问 <http://127.0.0.1:8765/>。BibTeX 复制按钮需要 localhost 或 HTTPS 安全上下文；浏览器不支持时可手动复制引用。联系邮箱仅在“加入我们”展示一次，以 `[AT]` 代替 `@`，禁用文字选择，不提供邮件直链或复制按钮。

## 修改

- `index.html`：简介、研究方向、动态、论文、团队、课程和联系方式。
- `styles.css`：字体、蓝色链接、双栏宽度和手机布局。
- `app.js`：手机导航、年份筛选、BibTeX 弹窗和复制。
- `assets/20261113_杨凌霄学院照_v02.jpg`：以用户提供的高清原图按面部中心裁成 1200 × 1600 像素半身照；网页使用竖向椭圆样式，电脑显示 120 × 152、手机 96 × 122 像素。
- `assets/aixlab-logo.svg`：可编辑的盾形与神经网络标识；下方 AIxLab 为独立绘制的几何字标，X 采用双贝塞尔曲带，宽度按 φ 关联并连续收窄。字标前倾 8°，总设计宽度为盾宽的 φ 倍，无末尾圆点。
- `assets/aixlab-wordmark.svg`：从完整标识提取的同源矢量字标，用于顶部导航和简介主标题。
- `assets/favicon-academic.svg`：同源简化的浏览器图标，保留盾形、X、四个端点与中央留白。
- `assets/20261113_NSS最佳论文奖_v01.jpg`：用户提供的 CROSS 最佳论文奖证书原图，点击获奖动态中的“Best Paper Award”或对应论文条目的证书链接查看，不在页面中展示缩略图。
- `SOURCES.md`：内容来源及发表年份的处理说明。

论文正文直接写在 HTML 中，关闭 JavaScript 也可阅读全部内容。新增论文时同步 `.publication` 的 `id`、`data-year`、年份按钮、`data-bib` 及 `sync_bib.py` 的 KEYS。发布前从个人主页规范化总库生成静态引用，复核时加 `--check`：

```powershell
python -B sync_bib.py D:/Y/nut/code-space/ylx1996.github.io/files/lxyang-260205.bib
python -B sync_bib.py D:/Y/nut/code-space/ylx1996.github.io/files/lxyang-260205.bib --check
```

这一步在发布前手动执行，不在访客浏览器请求外部总库。CROSS 按作者整理的 NSS 2026 会议信息暂引，核实正式出版后再更新提示与同步检查。动态按新到旧维护，超过 3 条自动折叠。`assets/portrait.webp` 是学院照 v02 的展示缩图；`assets/share.png` 只用于链接分享预览。

## 部署

将 `index.html`、`styles.css`、`app.js` 和 `assets/` 内实际引用的文件放入静态站点目录。所有本地资源使用相对路径，可用于 GitHub Pages 的独立仓库或子目录。

维护仓库：<https://github.com/SNNUAIXLab/aixlab>。推送 `main` 分支后由 GitHub Pages 自动部署，线上地址为 <https://snnuaixlab.github.io/aixlab/>。后续修改先在本地确认，再提交、推送并核验部署。
