# svg-learning 项目规则

## 定位

SVG 可视化互动学习指南：13 个章节从基础语法讲到生产实践，所有演示为浏览器内真实渲染的可交互 SVG。纯内容型站点，无后端、无状态。

## 常用命令

```bash
npm install
npm run dev        # 本地开发，http://localhost:3000
npm run build      # tsc -b && vite build，产物到 dist/
npm run lint       # eslint
```

## 技术栈

- React 19 + TypeScript + Vite 7（base 路径 `/svg-learning/`）
- Tailwind CSS 3 + shadcn/ui（组件在 `src/components/ui/`）
- 路由：单页滚动（Home.tsx 的 NAV 数组驱动导航锚点，未用 React Router 运行时路由）

## 目录约定

- `src/sections/` — 章节内容组件（Basics/Coordinates/.../EmbedCompat），一个文件覆盖 1–3 个章节
- `src/pages/Home.tsx` — 单页组装，NAV 数组是 13 章节的唯一事实来源（与 README 章节列表保持同步）
- `src/components/` — LiveEditor（实时调参编辑器）、lab（实验组件）、Footer
- `src/hooks/`、`src/lib/` — use-mobile、utils（cn）
- 路径别名 `@` → `src/`

## 当前状态与下一步

- 13 章全部上线，经 GitHub Actions（`.github/workflows/deploy.yml`）发布到 Pages，push main 即部署
- 在线地址：https://wangruofeng007.github.io/svg-learning/ （自定义域名 blog.wangruofeng007.com）
- 新增内容时：在 `src/sections/` 建组件 → Home.tsx 注册 NAV → README 章节列表同步
