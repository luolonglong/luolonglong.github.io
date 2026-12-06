---
layout: post
title: "做一个个人网站，一定要租服务器吗？"
description: "从一个 .github.io 网址开始，弄清谁做网页、谁管服务器，再把自己的学习博客发到网上。"
---

看到「上古清茗」的博客时，我先注意到了它的地址 `shanggqm.github.io`。我想做一个类似的站，放自己的学习笔记和项目复盘，于是有了第一个问题。这样的网站，服务器要自己准备吗？

[上古清茗的博客](https://shanggqm.github.io/) · [博客源码](https://github.com/shanggqm/shanggqm.github.io)

## 网页是谁做的，服务器是谁管的？

可以把它想成一本放在公共书架上的笔记。作者负责写内容，GitHub 提供书架和位置。有人打开网址，GitHub 就把相应的网页交给对方的浏览器。

这就是 GitHub Pages 做的事。这个站上的文章由 Markdown 文件保存。Jekyll 把它们变成可阅读的网页，然后由 GitHub Pages 发布。

## 放到我的需求里，什么方案够用？

第一版需要让人能看到首页、翻到文章列表，以及打开一篇笔记。文字、图片和链接已经能装下这些内容，GitHub Pages 就能托管。

如果以后想增加账号登录、让访客把数据保存下来，就要为这些功能接一个后台服务。那时再根据具体需求选。

## 这个站是怎么上线的？

1. 建一个叫 `luolonglong.github.io` 的公开 GitHub 仓库。
2. 把首页、关于页，以及这篇 Markdown 文章放进仓库。
3. 在仓库的 **Settings → Pages** 中选主分支作为发布来源。GitHub 会把网页发布到 `https://luolonglong.github.io/`。

可以把 [这个网站的源码](https://github.com/luolonglong/luolonglong.github.io) 和你正在读的网页对照起来看。仓库里的 `_posts` 文件夹存着文章原稿，当前这一页就是其中一篇发布后的样子。

## 参考资料

- [GitHub Pages 是什么](https://docs.github.com/zh/pages/getting-started-with-github-pages/what-is-github-pages)
- [GitHub Pages 快速入门](https://docs.github.com/zh/pages/quickstart)
- [用 Jekyll 添加新文章](https://docs.github.com/zh/pages/setting-up-a-github-pages-site-with-jekyll/adding-content-to-your-github-pages-site-using-jekyll)
