# Lucky Draw / 抽奖页面 (Vite)

一个基于 Vite 的纯前端抽奖项目（无后端、无数据库、可直接部署）。

## 项目结构

```text
.
├─ index.html
├─ package.json
├─ .gitignore
├─ src
│  ├─ main.js
│  └─ style.css
└─ README.md
```

## 本地运行

先进入项目目录，然后执行：

```bash
npm install
npm run dev
```

启动后终端会显示本地地址（通常是 `http://localhost:5173`），在浏览器打开即可。

## 打包与预览

```bash
npm run build
npm run preview
```

## 部署到 Vercel

1. 将项目推送到 GitHub 仓库  
2. 打开 [https://vercel.com](https://vercel.com) 并登录  
3. `Add New...` -> `Project` -> 导入仓库  
4. Framework Preset 选择 `Vite`（通常会自动识别）  
5. 点击 `Deploy`  
6. 部署完成后即可获得可分享链接（`https://xxx.vercel.app`）
