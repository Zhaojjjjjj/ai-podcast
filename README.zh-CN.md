# AI 播客 App

<div align="center">

[English](README.md) | [简体中文](README.zh-CN.md)

一个"为你朗读互联网的 AI"。自动抓取网站/RSS，使用 AI 总结内容，并转换为播客式音频。

</div>

---

## ✨ 功能特性

-   **智能网页爬虫**：自动检测 RSS 源或标准文章，提取干净的内容
-   **AI 智能总结**：将长文章转换为"要点总结"、"简单解释"或"技术深度分析"
-   **AI 音频生成**：使用文本转语音（TTS）生成播客节目
-   **播客播放器**：功能完整的持久化音频播放器，支持进度条、音量控制和后台播放
-   **现代化 UI**：基于 React、Tailwind CSS 和 Lucide Icons 构建

## 🏗 架构设计

### 技术栈

-   **前端**: React (Vite) + Tailwind CSS + Zustand
-   **后端**: Node.js + Express + Prisma (SQLite/PostgreSQL)
-   **AI 引擎**: OpenAI API (GPT-4 总结, TTS-1 语音)
-   **队列系统**: 内存队列（可扩展至 BullMQ/Redis）

### 工作流程

```
用户输入 URL → 后端任务入队 → 爬虫抓取 → AI 总结 → AI 生成音频 → 前端轮询播放
```

## 🚀 快速开始

### 环境要求

-   Node.js v18+
-   NPM 或 Yarn

### 安装步骤

1.  **克隆项目**

    ```bash
    git clone https://github.com/yourusername/ai-podcast.git
    cd ai-podcast
    ```

2.  **安装依赖**

    ```bash
    # 后端
    cd server
    npm install
    npx prisma generate
    npx prisma db push  # 初始化 SQLite 数据库

    # 前端
    cd ../client
    npm install
    ```

3.  **配置环境变量**

    创建 `server/.env` 文件：

    ```env
    PORT=3000
    DATABASE_URL="file:./dev.db"
    OPENAI_API_KEY="sk-..."  # 可选，未配置时使用模拟模式
    ```

### 运行应用

1.  **启动后端**

    ```bash
    cd server
    npm run dev
    ```

    后端运行在 `http://localhost:3000`

2.  **启动前端**

    ```bash
    cd client
    npm run dev
    ```

    前端运行在 `http://localhost:5173`

3.  **使用应用**
    -   打开浏览器访问 `http://localhost:5173`
    -   点击侧边栏的 **"New"** 按钮
    -   粘贴文章 URL（例如技术博客）
    -   点击 **"Generate Podcast"**
    -   等待处理完成后点击 **"Listen"** 播放

## 🤖 AI 提供商配置

应用支持三种 AI 提供商，可在设置页面切换：

### 1. Ollama (本地，推荐)

**完全免费，无需 API Key，隐私保护**

```bash
# 安装 Ollama
curl -fsSL https://ollama.com/install.sh | sh

# 下载模型（选择一个）
ollama pull llama2        # 7GB，速度快
ollama pull mistral       # 4GB，平衡
ollama pull qwen2.5       # 中文优化

# 启动服务
ollama serve
```

在设置页面配置：

-   **AI 提供商**: Ollama (本地)
-   **Base URL**: `http://localhost:11434`
-   **模型名称**: `llama2` (或你下载的模型)

### 2. OpenAI

需要 API Key（付费）

在设置页面配置：

-   **AI 提供商**: OpenAI
-   **API Key**: `sk-...`
-   **模型**: `gpt-4-turbo-preview` 或 `gpt-3.5-turbo`

### 3. Google Gemini

需要 API Key（有免费额度）

在设置页面配置：

-   **AI 提供商**: Google Gemini
-   **API Key**: 从 [Google AI Studio](https://makersuite.google.com/app/apikey) 获取
-   **模型**: `gemini-pro`

## 📁 项目结构

```
ai-podcast/
├── client/              # React 前端
│   ├── src/
│   │   ├── components/  # 可复用组件
│   │   ├── pages/       # 页面组件
│   │   ├── store/       # Zustand 状态管理
│   │   └── App.jsx      # 主应用
│   └── package.json
├── server/              # Express 后端
│   ├── src/
│   │   ├── controllers/ # 控制器
│   │   ├── services/    # 业务逻辑（爬虫、AI）
│   │   ├── routes/      # API 路由
│   │   └── index.js     # 服务入口
│   ├── prisma/          # 数据库模式
│   └── package.json
└── docker-compose.yml   # Docker 部署配置
```

## 🎯 核心 API

| 方法   | 端点                | 描述                   |
| ------ | ------------------- | ---------------------- |
| GET    | `/api/podcasts`     | 获取所有播客列表       |
| POST   | `/api/podcasts`     | 创建新播客（提交 URL） |
| GET    | `/api/podcasts/:id` | 获取单个播客详情       |
| DELETE | `/api/podcasts/:id` | 删除播客               |
| GET    | `/api/settings`     | 获取设置               |
| POST   | `/api/settings`     | 更新设置               |

## 🐳 Docker 部署

使用 Docker Compose 一键部署：

```bash
docker-compose up --build
```

## 🔧 常见问题

### 前端没有样式？

-   确保已安装 `postcss.config.js`
-   **重启 Vite 开发服务器**（重要！）

```bash
cd client
npm run dev
```

### OpenAI API 调用失败？

-   检查 `server/.env` 中的 `OPENAI_API_KEY` 是否正确
-   未配置时会自动使用**模拟模式**（Mock Mode），生成示例数据

### 数据库迁移错误？

```bash
cd server
npx prisma db push --force-reset
```

## 📝 待办功能

-   [ ] 支持多用户登录
-   [ ] 播放列表管理
-   [ ] 定时自动抓取
-   [ ] 睡眠定时器
-   [ ] PWA 离线支持
-   [ ] 多语言 TTS 支持

## 📄 开源协议

MIT License

## 🙏 致谢

-   OpenAI API
-   Mozilla Readability
-   Tailwind CSS
-   Prisma
