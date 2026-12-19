# Twenty Twelve for Jekyll（非官方移植版）

这是基于 WordPress 官方 Twenty Twelve 4.9 的静态博客移植项目。原版 CSS 与 Open Sans 字体直接复用，PHP 模板以 Jekyll Liquid 重写。适合 GitHub Pages，不需要 WordPress、PHP、数据库或额外服务器。

## 1. GitHub Pages 部署（最简单）

1. 解压 ZIP，将本目录内所有文件和文件夹（包括以点开头的文件）上传到你的 GitHub 仓库根目录。不要把整个 twenty-twelve-jekyll 文件夹嵌套在仓库里。
2. 免费账户请选择 Public 仓库；如果希望访问地址是 `https://你的用户名.github.io/`，仓库名称应为 `你的用户名.github.io`。
3. 编辑仓库根目录的 `_config.yml`，修改站名、副标题和作者。用户名主页、自定义域名的 `baseurl` 留空。若是 `https://用户名.github.io/仓库名/` 形式的项目站点，可以将 `baseurl` 设置为 `"/仓库名"`。
4. 仓库 Settings → Pages → Build and deployment → Source 选择 **Deploy from a branch**，Branch 选择 main（或实际分支）和 / (root)，点击 Save。
5. 在 Actions 查看构建结果，等待部署成功后访问 Pages 页面显示的地址。后续提交文件即可自动部署。

注意：不要创建 .nojekyll 文件，否则 Liquid 模板将不会被解析。

## 2. 发布文章

在 `_posts` 目录创建新文件，例如 `2026-12-19-new-post.md`：

```markdown
---
title: 我的新文章
categories: [嵌入式开发]
tags: [MCU, BMS]
---

这里开始写正文。

<!--more-->

这里是文章剩余部分。
```

- 文件名格式：YYYY-MM-DD-英文短名称.md。
- 首页默认显示全文；如果文章正文中插入 `<!--more-->`，首页只会展示标记前面的部分，并提供继续阅读链接。
- 在 `_config.yml` 中设置 `home_show_full_posts: false` 可以让首页统一显示摘要。
- 文章分类、标签、归档、RSS 和搜索索引自动更新。使用方括号维护分类与标签列表。
- 修改 `paginate: 5` 可调整每页显示的文章数量。
- 示例文章仅用于展示，可直接删除或替换。
- 图片可放在 `assets/images/`。建议用 Liquid 的相对地址过滤器适配项目子路径，例如 `![图片]({{ '/assets/images/photo.jpg' | relative_url }})`。文章头图可在文章头部设置 `image: /assets/images/photo.jpg`，再设置 `image_alt`。

## 3. 个性化

| 文件 | 用途 |
|---|---|
| _config.yml | 站名、描述、分页、横幅、首页摘要、侧栏开关 |
| _data/navigation.yml | 顶部菜单；站内路径以 / 开头 |
| _includes/sidebar.html | 侧栏组件的排列和增删 |
| _includes/footer.html | 页脚 |
| assets/css/twentytwelve.css | 未修改的官方原版 CSS |
| assets/css/jekyll-port.css | 移植适配、中文字体、代码、搜索等 |
| about.md | 关于页面 |
| _layouts/ | 页面、文章及整体布局 |

如果要修改网站外观，建议修改 jekyll-port.css，保留原版 CSS 作为基线。设置 `sidebar: false` 即可关闭整站侧栏；也可在某个页面的 Front Matter 中设置此项以关闭单页侧栏。设置 `header_image: "/assets/images/header.jpg"` 可显示自定义横幅，原版推荐 960×250 像素。

## 4. 本地开发

安装 Ruby、Bundler（Windows 建议 RubyInstaller with Devkit），运行：

```sh
bundle install
bundle exec jekyll serve
```

打开 http://localhost:4000/ 即可预览。如果站点配置了 baseurl，请访问对应子路径。更新配置文件后通常需要重新启动服务。

## 5. 说明

本项目使用 GitHub Pages 支持的 jekyll-paginate 和 jekyll-feed 插件。没有 WordPress 后台，也没有 PHP 评论、用户登录、数据库或 WordPress 插件兼容层。搜索用浏览器 JavaScript 读取构建时生成的 JSON，适合个人博客。文章和搜索索引中的内容都是公开的，不应存放内部或敏感资料。中文采用系统中文字体回退，因为原版 Open Sans 字体不包含中文。

官方主题文档：https://wordpress.org/documentation/article/twenty-twelve/

GitHub Pages 文档：https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll

许可与来源见 NOTICE.md、LICENSE、UPSTREAM-README.txt。

## 6. 本次移植验证

- 2026-12-19：原版 style.css 与官方 4.9 ZIP 内的文件逐字节比较一致。
- Jekyll 3.10.0 + jekyll-paginate 1.1.0 + jekyll-feed 0.17.0：实际构建成功。
- 根路径和 /demo 子路径分别构建：每套 14 个 HTML 页面、6 篇示例文章，检查了各自 457 个内部链接及锚点。
- Chromium 156 浏览器实测：首页、分页、文章详情、分类锚点、标签、月归档、中英文关键词搜索正常。
- 1366px 桌面宽度实测正文约 625px、侧栏 250px；390px 手机宽度检查折叠菜单和横向溢出，均通过。
- 尚未在你自己的 GitHub 仓库上执行线上部署。首次部署后建议检查 Actions 构建结果。
