# AIxLab 艾克斯实验室主页

2026-11-09 · v01

以杨凌霄个人主页为主要视觉依据，采用白底、蓝色链接、左侧实验室信息和右侧学术内容。SRLab 的参考仅用于栏目组织。无需框架、安装依赖或构建步骤。

## 预览

直接打开 `index.html` 即可浏览。也可以在本目录运行：

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

随后访问 <http://127.0.0.1:8765/>。复制按钮需要 localhost 或 HTTPS 安全上下文；浏览器不支持时仍可手动复制或点击邮箱链接。

## 修改

- `index.html`：简介、研究方向、动态、论文、团队、课程和联系方式。
- `styles.css`：字体、蓝色链接、双栏宽度和手机布局。
- `app.js`：手机导航、年份筛选、BibTeX 弹窗和复制。
- `assets/lingxiao-yang.jpg`：来自个人主页的导师照片。
- `assets/favicon-academic.svg`：可直接编辑的简洁图标。
- `SOURCES.md`：内容来源及发表年份的处理说明。

论文正文直接写在 HTML 中，关闭 JavaScript 也可阅读全部内容。需要新增论文时，复制一条 `.publication`，填写 `data-year`，并同步年份按钮和文末 `#bib-data` 内对应引用。CROSS 未提供的 PDF 和 BibTeX 没有补造。

## 部署

将 `index.html`、`styles.css`、`app.js` 和 `assets/` 内实际引用的文件放入静态站点目录。所有本地资源使用相对路径，可用于 GitHub Pages 的独立仓库或子目录。

本轮仅生成本地版本，未改动个人主页仓库，未提交、推送或发布。
