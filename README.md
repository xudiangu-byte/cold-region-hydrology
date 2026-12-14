# cold-region-hydrology

Cold Region Hydrology and Hazards Research Group Website

寒区水文与灾害研究团队主页，纯静态站点，由 GitHub Pages 从 `main` 分支根目录发布。

访问地址：https://xudiangu-byte.github.io/cold-region-hydrology/

## 修改后如何发布

单个文件可在 GitHub 中打开，点击铅笔图标编辑，再提交到 `main`。同时更新页面和素材时，可用 **Add file → Upload files** 上传改动文件，保留 `css/`、`js/`、`images/` 和 `video/` 等相对路径。有 Git 工作副本时，也可提交后运行 `git push origin main`。

在仓库的 **Actions** 中查看 **pages build and deployment** 是否成功，再打开网站检查。若浏览器仍显示旧版，可按 `Ctrl + F5` 强制刷新。

## 文件说明

| 路径 | 说明 |
| --- | --- |
| `index.html` | 首页、团队入口和页脚照片来源 |
| `li-chaoyue.html` | 团队负责人个人主页 |
| `results.html` | 列表和详情页共用模板 |
| `css/style.css`、`css/research.css` | 页面布局、黑体标题和移动端样式 |
| `js/app.js` | 导航、背景视频与页脚年份 |
| `js/results.js` | 论文数据、研究专题和详情页内容 |
| `images/` | 团队标志与实景照片 |
| `video/banner.mp4` | 首屏背景视频 |
| `publications.md` | 原有论文清单，供整理时参考 |

## 更新最新成果

在 `js/results.js` 的 `publications` 数组中按发表时间从新到旧添加论文。字段见文件开头的注释。每篇论文使用唯一、稳定的 `id`，配图路径从网站根目录写起，例如 `images/snow.jpg`。原文链接填写期刊页面或 DOI 网址。

论文尚未选定时，首页显示三个研究专题，点击“全部专题”可查看六个专题。填入论文后，首页和列表页自动切换到论文模式，原有专题详情链接仍可打开。

实景照片取自美国地质调查局（USGS）公开图库。首页页脚和专题详情页列出了原始链接。照片用于说明研究场景。
