/**
 * Layer 3: Tools - Deterministic Ollama Client
 * wraps the raw API fetch with strict error handling and SOP alignment.
 */

const BACKEND_URL = 'http://localhost:5000';

export class OllamaTool {
    /**
     * Executes the Generation SOP
     * @param {string} prompt - The fully constructed system+user prompt
     * @param {string} model - The model tag (default: llama3.2)
     * @returns {Promise<Object>} - The parsed JSON result
     */
    static async generate(prompt, model = 'llama3.2') {
        try {
            const response = await fetch(`${BACKEND_URL}/api/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: model,
                    prompt: prompt
                })
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error || `Backend Error: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error("Tool Execution Failed:", error);
            throw error;
        }
    }

    static async checkConnection() {
        try {
            const controller = new AbortController();
            setTimeout(() => controller.abort(), 2000);
            const response = await fetch(`${BACKEND_URL}/api/health`, { method: 'GET', signal: controller.signal });
            return response.ok;
        } catch {
            return false;
        }
    }
}
