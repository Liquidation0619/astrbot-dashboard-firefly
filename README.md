# AstrBot 管理面板

基于 CodedThemes/Berry 模板开发。

## Firefly Edition 视觉主题

当前 WebUI 以 [CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly) 的清爽薄荷绿、半透明卡片、圆角胶囊导航与柔和排版为灵感重绘，壁纸取自 Firefly 仓库的 `DesktopWallpaper` / `MobileWallpaper` 素材（`public/wallpapers/`）。产品功能、路由与后端 API 均保持原样。

- **登录与初始化**：`AuthShell` 统一了登录、两步验证、恢复码与首次设置页面的视觉；桌面端保留大幅 Firefly 壁纸，移动端自动切换竖版壁纸，表单仍沿用原来的登录流程。
- **透明覆盖模式**：`FullLayout` 把壁纸固定铺满整个视口并保持原图清晰；侧栏、顶栏、登录面板、卡片、标签栏、工具栏、配置/插件/会话工作区等容器使用半透明底色与 `backdrop-filter: blur(22px) saturate(1.32)` 毛玻璃。壁纸层不应用任何 `filter` / `backdrop-filter`，标题与空状态也都放在玻璃容器内，保证可读性。
- **小服务器性能**：不加载远程字体、视频或粒子画布；每个主题/设备只加载一张 50–100 KB 的 AVIF 壁纸，页面切换不重复请求；模糊只发生在容器合成层，背景自身不做模糊，也没有滚动监听或持续动画；不支持 `backdrop-filter` 的浏览器自动回退到高不透明度面板；动效仅使用 `transform/opacity` 并完整支持 `prefers-reduced-motion`。
- **暗色模式**：使用 Firefly `d3.avif` 夜景壁纸与深松石色表面，随 `themeMode` 自动切换，无闪烁初始化。

### 界面预览

| 登录（浅色） | 登录（深色） |
| --- | --- |
| ![登录页浅色模式](docs/screenshots/login-light.png) | ![登录页深色模式](docs/screenshots/login-dark.png) |

| 总览（浅色） | 总览（深色） | 总览（移动端） |
| --- | --- | --- |
| ![总览浅色模式](docs/screenshots/welcome-light.png) | ![总览深色模式](docs/screenshots/welcome-dark.png) | ![总览移动端](docs/screenshots/welcome-mobile.png) |

> 预览图使用本地 Mock 数据生成，仅用于展示界面；实际数据来自 AstrBot 后端。

### 性能预算

- 首屏入口脚本 377 KB（gzip 131 KB）、入口样式 318 KB（gzip 43 KB），相比全量注册 Vuetify 分别减少约 42% 和 31%。
- 登录页只加载一张 65 KB 的日间壁纸；移动端按媒体查询切换到 74 KB 竖图，暗色模式按需加载 100 KB 夜景图。无远程字体/CDN 请求。
- Vuetify 组件与指令由 `vite-plugin-vuetify` 按需引入，路由页面继续使用动态 `import()` 拆包。

## 本地开发

先在项目根目录启动后端：

```bash
uv sync
uv run main.py
```

在另一个终端启动 WebUI：

```bash
cd dashboard
pnpm install
pnpm dev
```

开发服务器默认运行在 `http://localhost:3000`，将 `/api` 请求代理到 `http://127.0.0.1:6185`。后端地址不同时，请修改 `vite.config.ts` 中的 `server.proxy`。

## 构建与 API 客户端

```bash
pnpm build
```

此命令检查 TypeScript 类型并生成 `dist/`。当后端 API 路由、请求/响应结构或 OpenAPI 定义发生变化时，在本目录运行 `pnpm generate:api` 重新生成前端客户端。

## 发布更新入口

WebUI 顶部的更新入口会打开更新对话框，通过后端 API 获取版本信息。`VITE_ASTRBOT_RELEASE_BASE_URL` 当前没有被前端代码读取，设置此变量不会改变更新入口。
