# Project Constitution

## Data Schemas

### Input Schema (User Prompt)
```json
{
  "user_input": "string", // The raw requirement or feature description from the user
  "model": "string", // Default: "llama3.2"
  "template": "string" // The internal prompt template to structure the output
}
```

### Output Schema (Test Case Structure)
The LLM will be instructed to return JSON matching this structure:
```json
{
  "test_suite_name": "string",
  "test_cases": [
    {
      "id": "string",           // e.g., "TC-001"
      "title": "string",        // Short summary
      "description": "string",  // Detailed description
      "preconditions": ["string"],
      "steps": ["string"],
      "expected_result": "string",
      "type": "string",         // e.g., "Positive", "Negative", "Edge Case"
      "priority": "string"      // "High", "Medium", "Low"
    }
  ]
}
```

## Behavioral Rules
- **Reliability**: Always return valid JSON. If the model fails, retry with a simplified prompt.
- **Tone**: Professional and QA-focused.
- **Logic**: 
    - Always include at least one negative test case.
    - Ensure steps are numbered and actionable.
- **Model**: Default to `llama3.2`.

## Architectural Invariants
- **Frontend**: Single Page Application (SPA) - likely Vanilla JS or lightweight React for speed, styled with proper CSS variables for a premium feel.
- **Backend/Middleman**: A lightweight Node.js/Express server (or Next.js API route) to proxy requests to Ollama (to handle CORS and timeout logic).
- **State Management**: Simple local state (no complex Redux needed).
