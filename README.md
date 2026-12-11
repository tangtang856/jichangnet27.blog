# 机场节点知识库 (`jichangce27.blog`)

纯静态 HTML + 原生 CSS 构建的轻量知识库站点，无需任何构建器（Builder）、Node.js 依赖或前端框架，双击 `index.html` 即可通过 `file://` 协议直接浏览，也可直接部署至任意静态托管平台。

## 目录与路径规范

- 所有站内链接、CSS（`css/style.css` / `../css/style.css`）、JS（`js/main.js` / `../js/main.js`）与图片（`images/...` / `../images/...`）均严格采用**相对路径**，不使用任何以 `/` 开头的根绝对路径。
- 根目录页面：`index.html`、`recommendations.html`、`rankings.html`、`search.html`、`tags.html`、`about.html`、`contact.html`、`privacy.html`、`404.html`。
- 栏目目录：`knowledge/`、`reviews/`、`tutorials/`、`blog/`，各目录内均包含 `index.html` 与具体文章 `.html` 文件。

## 本地预览

- **直接双击预览**：在文件管理器中直接双击 `index.html` 即可用浏览器打开（站内跳转、样式与离线搜索均基于相对路径与本地索引正常生效）。
- **本地 HTTP 服务预览**（可选）：在项目根目录运行 `python -m http.server 8080` 后访问 `http://localhost:8080`。

## 部署到 `jichangce27.blog`

直接将整个项目目录（无需构建步骤）上传或接入：
- **Cloudflare Pages / Netlify / Vercel**：构建命令留空，输出目录设为 `.`（根目录），绑定自定义域名 `jichangce27.blog`。
- **Nginx / Apache**：将项目文件上传至站点根目录，并配置 `404.html` 作为自定义错误页。

## 新增文章方法

1. 复制 `templates/article-template.html` 到目标栏目目录（如 `knowledge/`、`reviews/`、`tutorials/`、`blog/`），重命名为英文短横线文件名（如 `my-guide.html`）。
2. 修改 `<title>`、`meta description`、`canonical`、面包屑、正文与目录。
3. 在对应栏目的 `index.html` 中添加卡片入口，并在 `js/search.js` 与 `sitemap.xml` 中追加一条记录。
