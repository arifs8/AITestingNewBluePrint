import { OllamaTool } from './ollama_tool.js';

/**
 * Layer 2: Navigation - Decision Making
 * Coordinates between UI Inputs and Layer 3 Tools based on SOP.
 */

export class TestGeneratorAgent {
    constructor() {
        this.systemPromptTemplate = `You are an expert QA Engineer. Generate a test suite for the following requirement.
        
Requirement: "{REQ}"
Test Focus: {TYPE}

Output MUST be a valid JSON object with this structure:
{
  "test_suite_name": "string",
  "test_cases": [
    {
      "id": "TC-00X",
      "title": "string",
      "description": "string",
      "steps": ["step 1", "step 2"],
      "expected_result": "string",
      "priority": "High|Medium|Low"
    }
  ]
}

Return ONLY the JSON.`;
    }

    async execute(requirement, type) {
        // 1. Sanitize (SOP Step 1)
        if (!requirement || requirement.length > 2000) {
            throw new Error("Input invalid or too long.");
        }

        // 2. Construct Prompt (SOP Step 2)
        const prompt = this.systemPromptTemplate
            .replace('{REQ}', requirement)
            .replace('{TYPE}', type);

        // 3. Call Tool (SOP Step 3)
        // Layer 2 delegates execution to Layer 3
        return await OllamaTool.generate(prompt);
    }
}
