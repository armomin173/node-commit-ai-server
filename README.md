# 🚀 Commit AI Server

An AI-powered microservice that automatically generates clean, conventional commit messages directly from `git diff`.

Send your diff → get a structured commit message JSON.

Built with **Node.js + Hugging Face hosted LLMs**, deployed on Render.

---

## ✨ Features

- Generate commit messages from raw git diff
- Conventional Commits format
- Structured JSON output
- Stateless & lightweight
- Works with any repository or language
- Hosted inference via Hugging Face models
- Easy integration with Git hooks / CLI / CI pipelines

---

## 🧠 How It Works

~~~text
git diff → API → LLM → JSON → commit message
~~~

1. Accept diff text  
2. Clean/truncate large diffs  
3. Send to Hugging Face chat model  
4. Model returns structured JSON  
5. API responds with commit metadata  

---

## 📦 Tech Stack

- Node.js (Express)
- @huggingface/inference (InferenceClient)
- Hosted LLMs (Mistral / DeepSeek / Code models)
- Render deployment

---

## 🌐 Live API

Base URL:

~~~text
https://<your-render-url>.onrender.com
~~~

Health check:

~~~text
GET /
~~~

---

## 📡 API Usage

### Endpoint

~~~text
POST /generate-commit
~~~

---

### Request Body

~~~json
{
  "diff": "raw git diff output"
}
~~~

---

### Response

~~~json
{
  "type": "feat",
  "scope": "auth",
  "title": "add JWT middleware",
  "description": "Protect routes using JWT verification",
  "full": "feat(auth): add JWT middleware\n\nProtect routes using JWT verification"
}
~~~

---

## 🧪 Examples

### Using curl with real diff

~~~bash
git diff | curl -X POST https://<url>/generate-commit \
-H "Content-Type: application/json" \
-d @-
~~~

### Manual request

~~~bash
curl -X POST https://<url>/generate-commit \
-H "Content-Type: application/json" \
-d "{\"diff\":\"diff --git a/app.js b/app.js\n+ console.log('hello')\"}"
~~~

---

## ⚙️ Local Development Setup

### 1. Clone repository

~~~bash
git clone <repo-url>
cd commit-ai-server
~~~

### 2. Install dependencies

~~~bash
npm install
~~~

### 3. Create `.env`

~~~env
PORT=3000
HF_TOKEN=your_huggingface_token
HF_MODEL=mistralai/Mistral-7B-Instruct-v0.2
~~~

### 4. Start server

~~~bash
npm run dev
~~~

Server runs at:

~~~text
http://localhost:3000
~~~

---

## 🗂 Project Structure

~~~text
src/
 ├── routes/
 ├── controllers/
 ├── services/
 ├── utils/
 ├── middleware/
 ├── config/
 ├── app.js
 └── server.js
~~~

---

## 🧩 Responsibilities

- routes → HTTP routing  
- controllers → request handling  
- services → LLM integration logic  
- utils → helpers (diff cleaning, JSON parsing)  
- middleware → error handling  
- server.js → app entry point  

---

## 🔒 Notes & Best Practices

- Large diffs are automatically truncated
- Output is validated JSON
- Low temperature for deterministic commits
- Avoid sending proprietary code if using hosted inference
- Consider self-hosting models for sensitive projects

---

## 🚀 Future Improvements

- CLI tool (`git diff | commit-ai`)
- Git hook integration
- PR description generator
- Changelog generator
- Docker support
- Caching for repeated diffs
- Local/self-hosted model option

---

## 📄 License

MIT

---

## 👨‍💻 Author

Built as a lightweight AI DevTool to automate commit hygiene and improve developer workflow.
