# BLAST | Premium AI Test Case Generator

A professional-grade, local LLM-powered test suite generator built on the **BLAST** (Blueprint, Link, Assemble, Stylize, Test) methodology.

## 🚀 Quick Start

### 1. Prerequisites
- **Ollama** installed and running on `http://localhost:11434`.
- **Llama 3.2** model pulled (`ollama pull llama3.2`).

### 2. Launching the Services

**Backend (Flask):**
Open a new terminal and run:
```bash
python backend/app.py
```

**Frontend (Dashboard):**
Open a separate terminal and run:
```powershell
powershell -ExecutionPolicy Bypass -File tools/serve.ps1
```
Then open [http://localhost:9090](http://localhost:9090) in your browser.

## ✨ Features
- **BLAST AI Methodology**: Specialized prompts for Functional, Security, Edge Cases, and Performance testing.
- **Micro-Animations**: Fluid staggered entry animations and glassmorphism UI.
- **Paylod Refinement**:
  - **JSON Export**: One-click copy for integration.
  - **Markdown Report**: Downloadable documentation-ready reports.
- **SEO Ready**: Semantic HTML5 and performance-optimized structure.

## 🛠️ Architecture
- **Layer 1 (UI)**: Vanilla HTML/CSS/JS with Lucide icons.
- **Layer 2 (Agent)**: Specialized `TestGeneratorAgent` for prompt engineering and orchestration.
- **Layer 3 (Tool)**: `OllamaTool` for direct handshake with local LLM.

## 📝 Project Structure
- `/frontend`: All UI components and client-side logic.
- `/tools`: Utility scripts for serving and connectivity checks.
- `/architecture`: Technical SOPs and design blueprints.

---
*Created with BLAST AI Framework v2.0*
