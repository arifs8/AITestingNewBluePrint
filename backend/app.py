from flask import Flask, request, jsonify
from flask_cors import CORS
import ollama
import json

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

OLLAMA_BASE_URL = "http://localhost:11434"

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy", "service": "BLAST Backend"}), 200

@app.route('/api/generate', methods=['POST'])
def generate_tests():
    try:
        data = request.json
        prompt = data.get('prompt')
        model = data.get('model', 'llama3.2')

        if not prompt:
            return jsonify({"error": "Prompt is required"}), 400

        # Call Ollama via its python library
        response = ollama.generate(
            model=model,
            prompt=prompt,
            format='json',
            stream=False
        )

        # Parse the response
        result = json.loads(response['response'])
        return jsonify(result), 200

    except Exception as e:
        print(f"Error in backend: {str(e)}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("BLAST Backend starting on http://localhost:5000")
    app.run(port=5000, debug=True)
