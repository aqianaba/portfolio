# 钱子涵 · 机械工程作品集

本目录是作品集网站的主目录。后续先更新这里的源码和素材，再重新构建。根目录的 `index.html` 是 Vite 开发入口，保留原样。

## 本地预览

```sh
pnpm install
pnpm dev
```

终端会显示本地地址。已安装依赖时，直接运行 `npm run dev` 也可启动预览。

## 更新与上传

在本目录执行 `npm run build` 或 `pnpm build`，会同时生成以下文件。

- `作品集-离线版.html` 可双击查看，包含图片、视频、简历和证书。
- `gh-pages/index.html` 与离线版内容相同。手动更新 GitHub Pages 时，切换到 GitHub 的 `gh-pages` 分支，将这个文件上传到分支根目录，覆盖旧的 `index.html`。不要把外层文件夹一起上传。
- `dist/` 是多文件静态网站。使用 Cloudflare Pages 直接上传时，选择这个目录，或压缩目录内的全部文件，确保 `index.html` 在压缩包根目录。

构建不会发布网站。向 GitHub 的 `main` 分支提交源码时，请包含 `src/`、`public/media/`、`scripts/` 和项目配置。生成文件已由 Git 忽略，后续构建会重新生成。

## 内容位置

- 项目、能力与联系方式在 `src/content.js`。
- 页面结构在 `src/main.jsx`，配色、版心和布局在 `src/styles.css`。
- 项目图片和演示视频在 `public/media/`。涂布设备使用设备示意图。首页使用用户提供的线框机械臂参考图，并以该图制作无声循环背景。
