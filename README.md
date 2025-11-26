# AI Podcast App

<div align="center">

[English](README.md) | [简体中文](README.zh-CN.md)

An "AI that reads the Internet for you". This application automatically crawls websites/RSS, uses AI to summarize content, and converts it into a podcast-style audio feed.

</div>

---

## ✨ Features

-   **Web Crawler Engine**: Automatically detects RSS feeds or standard articles and extracts clean content
-   **AI Summarization**: Converts long articles into "Bullet Points", "Simple Explanations", or "Technical Deep Dives"
-   **AI Audio Generation**: Uses Text-to-Speech (TTS) to generate podcast episodes
-   **Podcast Player**: Fully functional persistent audio player with scrubbing, volume control, and background play
-   **Modern UI**: Built with React, Tailwind CSS, and Lucide Icons

## 🏗 Architecture

### Tech Stack

-   **Frontend**: React (Vite) + Tailwind CSS + Zustand
-   **Backend**: Node.js + Express + Prisma (SQLite/PostgreSQL)
-   **AI Engine**: OpenAI API (GPT-4 for summary, TTS-1 for audio)
-   **Queue**: In-memory job queue (scalable to BullMQ/Redis)

### Workflow

```
User Input URL → Backend Enqueues → Crawler → AI Summary → AI Audio → Frontend Plays
```

## 🚀 Getting Started

### Prerequisites

-   Node.js v18+
-   NPM or Yarn

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/yourusername/ai-podcast.git
    cd ai-podcast
    ```

2.  **Install Dependencies**

    ```bash
    # Backend
    cd server
    npm install
    npx prisma generate
    npx prisma db push  # Initialize SQLite database

    # Frontend
    cd ../client
    npm install
    ```

3.  **Environment Variables**

    Create `server/.env`:

    ```env
    PORT=3000
    DATABASE_URL="file:./dev.db"
    OPENAI_API_KEY="sk-..."  # Optional. Uses Mock Mode if not provided.
    ```

### Running the App

1.  **Start Backend**

    ```bash
    cd server
    npm run dev
    ```

    Backend runs at `http://localhost:3000`

2.  **Start Frontend**

    ```bash
    cd client
    npm run dev
    ```

    Frontend runs at `http://localhost:5173`

3.  **Usage**
    -   Open browser at `http://localhost:5173`
    -   Click **"New"** in the sidebar
    -   Paste an article URL (e.g., tech blog post)
    -   Click **"Generate Podcast"**
    -   Wait for processing, then click **"Listen"** to play

## 📁 Project Structure

```
ai-podcast/
├── client/              # React Frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── store/       # Zustand state management
│   │   └── App.jsx      # Main app
│   └── package.json
├── server/              # Express Backend
│   ├── src/
│   │   ├── controllers/ # Controllers
│   │   ├── services/    # Business logic (Crawler, AI)
│   │   ├── routes/      # API routes
│   │   └── index.js     # Server entry
│   ├── prisma/          # Database schema
│   └── package.json
└── docker-compose.yml   # Docker deployment
```

## 🎯 Core API

| Method | Endpoint            | Description                     |
| ------ | ------------------- | ------------------------------- |
| GET    | `/api/podcasts`     | Get all podcasts                |
| POST   | `/api/podcasts`     | Create new podcast (submit URL) |
| GET    | `/api/podcasts/:id` | Get single podcast              |
| DELETE | `/api/podcasts/:id` | Delete podcast                  |
| GET    | `/api/settings`     | Get settings                    |
| POST   | `/api/settings`     | Update settings                 |

## 🐳 Docker Deployment

Run the entire stack with Docker Compose:

```bash
docker-compose up --build
```

## 🔧 Troubleshooting

### No styles in frontend?

-   Ensure `postcss.config.js` exists
-   **Restart Vite dev server** (Important!)

```bash
cd client
npm run dev
```

### OpenAI API errors?

-   Check `OPENAI_API_KEY` in `server/.env`
-   Without API key, app runs in **Mock Mode** with sample data

### Database migration errors?

```bash
cd server
npx prisma db push --force-reset
```

## 📝 Roadmap

-   [ ] Multi-user authentication
-   [ ] Playlist management
-   [ ] Scheduled auto-crawling
-   [ ] Sleep timer
-   [ ] PWA offline support
-   [ ] Multi-language TTS

## 📄 License

MIT License

## 🙏 Acknowledgments

-   OpenAI API
-   Mozilla Readability
-   Tailwind CSS
-   Prisma
