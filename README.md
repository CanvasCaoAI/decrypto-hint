# 截码战 · 关键词生成器

纯静态网页，内置 4,000 个中文词条。每次从完整词库抽取一组 4 个关键词，每张卡都显示对应的类别。

## 提示挑战

每轮点一次「抽一张挑战卡」，两队共用抽到的类别。每队给出的三个提示里，至少一个要符合该类别。切到「提示挑战」时只显示挑战卡。切回「关键词」会保留原来的四个词。

## 本地打开

在浏览器里打开 `index.html`。页面可以离线使用，无需安装依赖。

| 文件 | 修改内容 |
| --- | --- |
| `index.html` | 页面结构和文案 |
| `assets/styles.css` | 布局、颜色和深色模式 |
| `assets/app.js` | 洗牌、抽词和抽挑战卡 |
| `assets/challenges.js` | 提示挑战题库，每行一张卡 |
| `assets/words.js` | 词语和类别，每行一个词条 |
| `.gitignore` | 排除本地编辑器配置及原始 HTML 备份 |
| `.nojekyll` | 让 GitHub Pages 直接提供静态文件 |

## 发布到 GitHub Pages

1. 在 GitHub 创建一个空的公开仓库，例如 `decrypto-hint`。
2. 在本目录运行以下命令，将 `YOUR_USERNAME` 换成你的 GitHub 用户名。如果本目录已初始化 Git，可以从 `git add` 开始。

   ```sh
   git init -b main
   git add .gitignore .nojekyll README.md index.html assets/
   git commit -m "Add static keyword generator"
   git remote add origin https://github.com/YOUR_USERNAME/decrypto-hint.git
   git push -u origin main
   ```

3. 打开仓库的 **Settings → Pages**。将 **Source** 设为 **Deploy from a branch**，选择 `main` 和 `/(root)`，保存。
4. 部署完成后，在 **Settings → Pages** 查看网址。按以上示例创建的站点地址为 `https://YOUR_USERNAME.github.io/decrypto-hint/`。以后推送到 `main` 会更新网页。

[GitHub Pages 官方配置说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
