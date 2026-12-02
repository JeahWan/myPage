# Jeah · 第七天堂

个人主页 —— Seventh Heaven / Tifa 主题重制版。纯静态、无依赖，直接部署即可。

## 结构

- `index.html` —— 页面结构与全部内容（作品、文章、联系方式）
- `css/tifa.css` —— 全部样式（响应式、动效、暗色主题）
- `js/tifa.js` —— 余烬粒子、滚动进度、入场动画、背景音乐
- `img/avatar-480.jpg` —— 头像（压缩版）

## 背景音乐

《Midgar Nocturne》是为页面写的原创氛围片段，由 Web Audio API 在浏览器里实时合成，不依赖音频文件或第三方接口。

浏览器禁止自动播放声音。iOS Safari 在没有用户交互时无法播放有声音频，页面会在首次点击 / 触摸 / 按键时自动开始播放（如果手动暂停过，则不再自动开始）。Safari 16.4+ 支持 `navigator.audioSession.type = "playback"`，开启后即使 iPhone 处于静音模式也能出声；更旧的系统仍会被静音键静音。

想换成自己的录音，可把 `js/tifa.js` 末尾 `music()` 部分替换成一个 `<audio loop>` 元素加播放/暂停逻辑，并在 `index.html` 里加入对应按钮。

## 联系方式

联系区使用「微信」按钮：点击后会复制微信号到剪贴板，并尝试唤起微信 App（通过 `weixin://`）。微信号不直接显示在页面按钮上，存放在 `index.html` 的 `data-id` 属性中。

## 文章栏目

首页「文章」区展示简书主页阅读量最高的四篇（按 2026-12 页面数据抓取，阅读数分别为 9,812 / 7,140 / 5,664 / 4,882）。简书没有公开 API，且前端跨域抓取会被拦截，所以标题、链接、阅读数直接写在 `index.html` 里；文章或数据有变化时手动替换即可。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 其他

`index2.html`（简书跳转）、`index3.html`、`fir_download.html` 为旧页面，保留未删除。
