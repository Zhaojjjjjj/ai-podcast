# 🚀 多 AI 源配置功能使用指南

## 已完成的更改

### 1. 数据库扩展

-   支持 OpenAI、Gemini、Ollama 三种 AI 提供商
-   每个提供商独立配置（API Key、Base URL、模型名称）
-   TTS 提供商独立配置

### 2. AI Service 重构

-   适配器模式支持多个 AI 提供商
-   自动从数据库读取配置
-   错误降级到 Mock 模式

### 3. 前端设置页面

-   完整的 UI 配置界面
-   动态显示当前提供商的配置项
-   Ollama 配置有特殊的绿色高亮提示

## 🔧 更新步骤

### 1. 重新生成数据库

```bash
cd server
npx prisma db push
```

### 2. 重启服务器

```bash
# 停止当前运行的服务器（Ctrl+C）
npm run dev
```

### 3. 配置 Ollama（如果使用本地模型）

```bash
# 确保 Ollama 正在运行
ollama serve

# 在另一个终端，验证模型
ollama list

# 如果没有模型，下载一个
ollama pull qwen2.5  # 中文优化，推荐
# 或
ollama pull llama2   # 英文，速度快
```

### 4. 在前端配置

1. 打开 `http://localhost:5173`
2. 点击侧边栏 **"Settings"**
3. 选择 **AI 提供商**: `Ollama (本地)`
4. 配置：
    - **Base URL**: `http://localhost:11434`
    - **模型名称**: `qwen2.5` (你下载的模型名称)
5. 点击 **"保存设置"**

## 🎯 测试

1. 回到首页
2. 点击 **"New"** 创建播客
3. 粘贴一个文章 URL（例如：https://news.ycombinator.com）
4. 点击 **"Generate Podcast"**
5. 观察后端日志，应该看到 Ollama 的请求

## 📝 注意事项

### Ollama 常见问题

-   **连接失败**: 确保 `ollama serve` 正在运行
-   **模型不存在**: 运行 `ollama pull <model-name>`
-   **生成速度慢**: 正常现象，本地模型比云端 API 慢

### Settings 缓存

-   AI Service 会缓存 settings
-   如果修改了配置但没生效，重启服务器即可

## 🔍 验证 Ollama 连接

```bash
# 测试 Ollama 是否正常
curl http://localhost:11434/api/generate -d '{
  "model": "qwen2.5",
  "prompt": "Hello, world!",
  "stream": false
}'
```

如果返回 JSON 响应，说明 Ollama 工作正常。
