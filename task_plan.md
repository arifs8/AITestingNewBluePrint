# Task Plan: Local LLM Testcase Generator

## Phase 1: Initialization & Blueprint (Completed)
- [x] Create Project Memory files
- [x] Answer Discovery Questions
- [x] Define Data Schema in `gemini.md`
- [x] Approve Blueprint

## Phase 2: Foundation (Frontend & Backend Setup)
- [ ] Initialize project structure (Next.js is recommended for easy API routes + UI).
- [ ] Create `index.css` with premium color variables (dark mode, glassmorphism).
- [ ] Create a basic `OllamaService` class/module to handle API connection.
- [ ] Verify connection to local Ollama instance (`http://localhost:11434`).

## Phase 3: Core Implementation
- [ ] Create the **Prompt Template** module (the system prompt that forces JSON output).
- [ ] Build the **Chat Interface** (Input area + specific requirement fields).
- [ ] Build the **Test Case Display** component (Cards/Table view of generated tests).
- [ ] Implement the "Generate" logic connecting UI -> API -> Ollama -> UI.

## Phase 4: Polish & Delivery
- [ ] Add "Copy to Clipboard" functionality (Markdown/JSON).
- [ ] Add Loading states (Skeleton loaders or progress bars).
- [ ] Error handling (e.g., if Ollama is offline).
- [ ] Final Design Polish (Animations, spacing).
