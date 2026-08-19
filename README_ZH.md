# 🚀 Alti-Studio - 跨境出海与外贸 AI 智能桌面工作台

<p align="center">
  <img src="./build/logo.png" width="140" height="140" alt="Alti-Studio Logo" /><br>
  <b>面向全球化出海卖家与外贸团队的开源桌面级 AI 工作中枢</b>
</p>

<p align="center">
  <a href="https://alti.2000m.net">官方网站</a> | 
  <a href="https://github.com/2000m-net/Alti-studio">GitHub 仓库</a> | 
  <a href="https://docs.cherry-ai.com">基础框架文档</a>
</p>

---

## 📖 项目定位与简介 (Overview)

`Alti-Studio` 是一款专为**跨境电商、独立站操盘手与外贸出海团队**量身定制的开源 AI 桌面工作台。

本项目基于优秀的开源项目 Cherry Studio 深度定制，遵循 **AGPL-3.0** 开源协议。核心理念为：**“端侧数据绝对隐私 + BYOK (自带 Key) 零中转 + 原生开箱即用出海工具链 (GEO-SEO / 本地脱敏 / 扩展生态)”**。

---

## 🔥 核心特性 (Key Features)

### 1. 🛡️ 本地双向脱敏引擎 (Local Privacy & Anonymization)
* **端侧隐私保护**：在使用公有云大模型（Claude 3.5 / GPT-4o / DeepSeek）时，客户端在请求外发前通过本地引擎毫秒级识别并替换邮箱、电话、IP、私有产品型号、目标底价等敏感数据。
* **无感还原**：模型返回结果后，在本地毫秒级反向还原，既享受顶级模型算力，又保证企业核心资产 100% 数据不出境。
* **审查抽屉**：提供实时的脱敏审查与还原测试面板，安全过程 100% 透明可视。

### 2. 🌐 开箱即用出海 GEO-SEO 引擎 (Generative Engine Optimization)
* **AI 搜索引擎意图评估**：内置免费开源的 GEO-SEO 诊断预设，评估网站在 Perplexity、ChatGPT Search、Google AI Overviews 中的被引与展示机会。
* **结构化 Schema 模板库**：内置标准的 Product、FAQPage、Breadcrumb 等 JSON-LD 结构化代码模版。

### 3. 🧩 标准 MCP (Model Context Protocol) 原生生态
* 深度集成 Anthropic Model Context Protocol 标准协议。
* 图形化一键添加 Stdio / SSE 类型的本地与远程 MCP 扩展。

### 4. ⚡ 极速轻量开发体验 (Fast Dev Experience)
* 针对 Electron 桌面开发进行深度优化，提供 `pnpm dev:fast` 指令，日常调试跳过原生模块重新编译，实现 2~3 秒极速热启动。

---

## 🛠️ 快速上手 (Quick Start)

### 运行环境要求
* Node.js: `>= 24.11.1 < 24.16.0`
* 包管理器: `pnpm >= 9.0.0`

### 1. 安装依赖
```bash
git clone https://github.com/2000m-net/Alti-studio.git
cd Alti-studio
pnpm install
```

### 2. 启动开发模式
```bash
# 推荐：日常极速启动 (2~3秒启动，跳过原生模块重新编译)
pnpm dev:fast

# 首次环境构建或升级依赖后完整启动
pnpm dev
```

### 3. 应用打包构建
```bash
# Windows 打包
pnpm build:win

# macOS 打包
pnpm build:mac

# Linux 打包
pnpm build:linux
```

---

## 📂 开源仓库代码结构

```text
Alti-studio/
├── build/                        # 品牌图标与打包构建资源
├── src/
│   ├── main/                     # Electron 主进程核心逻辑
│   ├── preload/                  # 安全上下文桥接脚本
│   ├── renderer/                 # 前端 UI 界面 (React + TailwindCSS + Radix UI)
│   │   └── components/security/  # 本地脱敏审查面板 (AnonymizationDrawer.tsx)
│   └── shared/                   # 主进程与渲染进程共享代码
│       ├── security/             # 本地脱敏替换与反向还原引擎
│       └── data/presets/         # 开箱即用 MCP 预设 (mcpPresets.ts)
├── electron.vite.config.ts       # 构建配置文件
└── package.json                  # 项目依赖与极速开发指令
```

---

## 📜 开源协议与致谢 (License & Acknowledgements)

* 本项目基于 [Cherry Studio](https://github.com/CherryHQ/cherry-studio) 构建，遵循 **AGPL-3.0** 开源许可证。
* 品牌与商标归属于 **2000m.net**。

