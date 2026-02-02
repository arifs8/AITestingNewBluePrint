# Findings & Research

- **Protocol 0 initiated**: Project Memory created.
- **Environment Constraints**:
    - **Node.js**: Not found.
    - **Python**: Not found.
    - **Ollama CLI**: Not in PATH, but server running on port 11434.
- **Architectural Shift**: 
    - Cannot use Next.js/React (requires Node).
    - Cannot use Python scripts.
    - **Decision**: Build a **Vanilla HTML/JS Single Page App**.
    - **Constraint**: User must set `OLLAMA_ORIGINS="*"` environment variable to allow browser requests to local Ollama.
