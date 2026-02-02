# SOP: Test Case Generation Logic

## Goal
Generate a structured JSON test suite from a user description using Ollama.

## Inputs
- **User Requirement**: String
- **Test Focus**: Enum (Functional | Security | Edge Cases)
- **Model**: String (Default: llama3.2)

## Logic Steps
1.  **Sanitize Input**: Ensure input is not empty and < 1000 chars.
2.  **Construct System Prompt**:
    - Inject "Strict JSON" rule.
    - Inject "Role: QA Engineer" instruction.
    - Inject logic for specific "Test Focus" (e.g., if Security, ask for SQL injection).
3.  **Call Ollama API**:
    - URL: `http://localhost:11434/api/generate`
    - Format: `json`
    - Stream: `false`
4.  **Validate Output**:
    - Check if JSON is parseable.
    - Check if `test_cases` array is not empty.
5.  **Return**: JS Object.

## Edge Cases
- **Ollama Offline**: Catch Fetch Error -> Return UI Error Toast.
- **Model Hallucination**: If valid JSON but missing keys -> Use Fallback UI.
- **Empty Output**: Retry once with "Simpler Prompt".
