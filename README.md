# AI 产品课程

课程从学员同题测试出发，沿着一个真实任务，看 AI 怎样查资料、使用工具、处理订单和参与团队工作。每一课都留有可核对的案例和动手题。

- [课程网站](https://maker-yoyo.github.io/ai-product-course/)
- [GitHub 仓库](https://github.com/Maker-YOYO/ai-product-course)
- [课程编写与维护规范](AGENTS.md)

## 课程目录

| 课程 | 内容 |
| --- | --- |
| [第 01 课 · 从一次体验到一个可用的产品](docs/lessons/01-ai-product-intro/index.html) | 同题测试、行业时间轴、RAG、工作流、智能体、AI 入口、企业协作和往期作品。 |

本地阅读时，打开 `docs/index.html`。页面和课程配图使用相对路径，下载完整仓库后即可离线阅读。外部参考资料由原始网页提供。

## 发布到 GitHub Pages

1. 从仓库的 `main` 分支开始维护课程。按 `docs/lessons/编号-英文短名/` 增加课程目录，入口命名为 `index.html`，配图放在同级的 `assets/`。
2. 更新 `docs/index.html` 和本 README 的课程目录。本地打开首页和对应讲义，检查手机排版、配图、章内跳转、作业和来源链接。
3. 提交并推送 `main`。首次发布时，到仓库 **Settings → Pages → Build and deployment** 选 **Deploy from a branch**，选择 **main** 和 **/docs**，保存。GitHub Pages 从 `docs/` 读取静态网页。
4. 等 Pages 构建成功后，打开[课程网站](https://maker-yoyo.github.io/ai-product-course/)，再从首页进入第一课。核对行业时间轴、图片和学生视角，并确认 Pages 构建对应刚提交的版本。

首次配置完成后，更新 `main` 分支的 `docs/` 即可触发发布。发布身份使用已配置的 GitHub 登录或授予本仓库权限的凭据。凭据存于本机凭据管理器或受控的密钥配置。

[GitHub Pages 发布源官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
