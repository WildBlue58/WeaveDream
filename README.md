# 织梦 WeaveDream

> 在浏览器中搭建、调整并导出页面的可视化编辑器。

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![MIT](https://img.shields.io/badge/License-MIT-2ea44f)](./LICENSE)

[![在线体验](https://img.shields.io/badge/在线体验-Vercel-F97316?style=flat-square&logo=vercel&logoColor=white)](https://weave-dream.vercel.app/)
[设计系统](./DESIGN.md) · [产品约束](./PRODUCT.md) · [文档索引](./docs/INDEX.md)

织梦是一个纯前端低代码页面编辑器。它把深石墨色的专业工作台与暖白画布放在一起，让用户从空白页或预设起稿，通过拖拽或点按添加组件，在画布上直接选择节点，并在右侧完成内容与布局调整。

当前版本聚焦一个真实、完整、可独立运行的浏览器端编辑流程，不依赖后端、账号或远程存储。

## 在线演示

打开 [weave-dream.vercel.app](https://weave-dream.vercel.app/) 即可直接体验，无需安装、登录或配置 API。

[![WeaveDream 桌面端编辑器](./docs/screenshots/weave-dream-desktop.png)](https://weave-dream.vercel.app/)

<sub>桌面端：左侧组件库与图层、中间暖白画布、右侧属性检查器，全部由当前组件树实时驱动。</sub>

<p>
  <a href="https://weave-dream.vercel.app/">
    <img src="./docs/screenshots/weave-dream-mobile.png" width="320" alt="WeaveDream 移动端编辑器" />
  </a>
  <br />
  <sub>移动端：在 390 px 宽度下保留完整编辑入口，通过“组件 / 画布 / 属性”三个底部入口切换工作区。</sub>
</p>

推荐体验路径：

1. 在空画布选择任一预设，得到真实、可继续拆分的组件树。
2. 从组件库拖拽或点按添加物料，再在画布或图层中选择节点。
3. 在右侧调整内容与布局，体验撤销、重做以及连续输入合并。
4. 打开实时预览，或导出当前组件树对应的 JSON。

上方图片均来自本项目的本地真实运行态，不包含静态 Mock 拼图。

## 核心能力

- **从真实结果起稿**：空白画布提供三种可编辑预设，生成的是真实组件树，而不是静态示意。
- **拖拽与点按双路径**：组件库支持拖到画布或直接点按添加，不把操作能力绑定在单一输入方式上。
- **九种基础物料**：Page、Container、Card、Button、Text、Title、Input、Image、Divider。
- **嵌套与层级管理**：Container、Card、Page 支持子组件；图层树展示父子缩进，属性面板提供可点击的祖先路径。
- **实时属性编辑**：每种物料都有对应的属性编辑器，修改会立即反映到画布。
- **克制的历史模型**：组件增删、移动、复制粘贴和属性修改均可撤销/重做，连续输入会合并为一次属性变更，撤销后仍保留有效的当前选区。
- **桌面与手机布局**：桌面使用三栏工作区，窄屏切换为单工作区与三入口底栏；画布可切换桌面和手机宽度。
- **实时预览与 JSON 导出**：预览复用真实组件树；导出得到可继续处理的标准 JSON。

## 快速开始

环境要求：

- Node.js `20.19+` 或 `22.12+`
- pnpm `9+`

```bash
pnpm install
pnpm dev
```

打开终端输出的本地地址，默认是 `http://localhost:5173/`。若需要固定到设计验收端口：

```bash
pnpm dev --host 127.0.0.1 --port 5177
```

构建生产版本：

```bash
pnpm build
pnpm preview
```

## Vercel 部署

线上版本由 Vercel 的 `Production` 环境从 GitHub `master` 分支自动构建，无需配置后端或环境变量：

- **构建命令**：`pnpm build`
- **输出目录**：`dist`
- **生产地址**：[weave-dream.vercel.app](https://weave-dream.vercel.app/)
- **路由配置**：`vercel.json` 已将页面路由回退到 `index.html`

向 `master` 合入提交并推送后，Vercel 会重新执行生产构建并更新线上地址。

## 设计与交互

设计方向是 **“石墨工作台上的暖白纸张”**：

- 深色外壳负责承载工具与检查器，让唯一明亮的画布成为视觉中心。
- 橙色只用于主操作、当前选择和关键状态，不承担装饰填充。
- 空画布不是空白占位，而是同时提供标题说明、组件入口与三种起稿方式。
- 桌面与手机都保留完整功能；手机端通过底栏在组件、画布和属性之间切换。
- 所有操作同时提供文字、形状或位置提示，关键控件拥有可访问名称与清晰焦点态。
- 动效只服务于状态变化，并在 `prefers-reduced-motion` 下关闭位移和缩放。

完整的色彩角色、字号层级、组件状态、响应式规则与反模式见 [DESIGN.md](./DESIGN.md)。

### 开源基准与借鉴边界

本轮交互升级参考了同类开源编辑器的公开设计与实现，只借鉴机制，不复制品牌视觉：

| 来源 | 借鉴内容 |
| --- | --- |
| [Puckeditor/Puck](https://github.com/puckeditor/puck) | 基于真实组件路径的面包屑与祖先跳转 |
| [GrapesJS](https://github.com/GrapesJS/grapesjs) | Undo Manager 的完整历史思路、导航器与设备宽度意识 |
| [Craft.js](https://github.com/prevwong/craft.js) | 可序列化组件树、分层面板与 React 原生编辑边界 |
| [Webstudio](https://github.com/webstudio-is/webstudio) | 高密度专业编辑器外壳、快捷键可发现性与持续同步状态意识 |
| [Alibaba LowCodeEngine](https://github.com/alibaba/lowcode-engine) | 面向扩展的编辑器分区与协议化思维 |

## 技术架构

```mermaid
flowchart LR
  UI["Header / 组件库 / 画布 / 属性面板"] --> Store["Zustand 组件树与历史记录"]
  Store --> Materials["9 种物料组件"]
  Store --> Editors["PropertyEditor 注册表"]
  Store --> Preview["实时预览"]
  Store --> Export["JSON 导出"]
```

关键技术选择：

- **React 19 + TypeScript**：应用源码全部为 TS/TSX，启用严格类型检查。
- **Vite 7**：负责开发服务器、生产构建与依赖分包。
- **Zustand**：用单一组件树驱动画布、图层、属性检查器与导出。
- **React DnD**：处理组件库到容器的拖放。
- **Ant Design**：保留复杂输入控件、提示与预览弹窗的成熟交互。
- **CSS Tokens + TailwindCSS**：形成独立、可读的编辑器设计系统，不引入额外大型 UI 框架。

核心数据流：

1. `component-config.tsx` 注册物料及其默认属性。
2. 组件库操作写入 Zustand 组件树，并建立历史快照。
3. 画布、图层与祖先路径共享同一份组件数据。
4. 属性修改经过对应编辑器写回组件树，并在连续输入窗口内合并历史。
5. 预览和导出直接消费当前组件树，不使用另一套演示数据。

## 项目结构

```text
src/
├── App.tsx
├── editor/
│   ├── components/       # Header、组件库、画布、图层、属性检查器
│   ├── hooks/            # 拖放等共享交互
│   ├── materials/        # 9 种真实页面物料
│   ├── stores/           # 组件树、历史与配置注册
│   ├── editor.css        # 编辑器界面与响应式规则
│   ├── presets.ts        # 空画布起稿预设
│   └── interface.ts
├── index.css             # 全局设计令牌与基础样式
└── main.tsx
```

## 开发脚本

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 启动 Vite 开发服务器 |
| `pnpm typecheck` | 运行 TypeScript 严格类型检查 |
| `pnpm lint` | 运行 ESLint |
| `pnpm build` | 类型检查并生成生产构建 |
| `pnpm preview` | 本地预览生产构建 |

## 语言与质量

- 应用源码已全部采用 TypeScript/TSX；语言审计仅保留 `eslint.config.js` 这一项工具配置，没有 `.js`/`.jsx` 应用源码。
- `pnpm typecheck`、`pnpm lint` 与 `pnpm build` 均通过。
- 项目不引入测试框架，也不在仓库内维护测试文件；交付前以生产构建和真实浏览器渲染验收为准。

## 当前边界

- 数据仅保存在当前浏览器会话内；刷新或关闭页面会丢失未导出的修改，JSON 导出是当前唯一持久化方式。
- 当前是单页面编辑器，不包含多页面路由、模板市场、账号、云端协作或服务端存储。
- 预览与画布反映同一组件树的浏览器端渲染结果，不等同于服务端发布产物。
- 组件能力以仓库内置的九种物料为准，不宣称存在未实现的插件市场或完整设计工具能力。

## 文档

- [设计系统](./DESIGN.md)
- [产品定义与约束](./PRODUCT.md)
- [架构说明](./docs/architecture/PROJECT_STRUCTURE.md)
- [组件开发](./docs/development/COMPONENT_DEVELOPMENT.md)
- [代码规范](./docs/development/CODING_STANDARDS.md)
- [文档索引](./docs/INDEX.md)

## 许可证

本项目使用 [MIT License](./LICENSE)。
