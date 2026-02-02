import ollama
import json
import sys
import argparse

def generate_test_cases(requirement, focus="Functional", model="llama3.2"):
    """
    CLI Tool to generate test cases using the BLAST methodology.
    """
    print(f"\n🚀 [BLAST AI] Analyzing requirement with {model}...")
    print(f"🎯 [Focus] {focus}")
    
    system_prompt = f"""You are an expert QA Engineer. Generate a test suite for the following requirement.
        
Requirement: "{requirement}"
Test Focus: {focus}

Output MUST be a valid JSON object with this structure:
{{
  "test_suite_name": "string",
  "test_cases": [
    {{
      "id": "TC-00X",
      "title": "string",
      "description": "string",
      "steps": ["step 1", "step 2"],
      "expected_result": "string",
      "priority": "High|Medium|Low"
    }}
  ]
}}

Return ONLY the JSON."""

    try:
        response = ollama.generate(
            model=model,
            prompt=system_prompt,
            format="json",
            stream=False
        )
        
        result = json.loads(response['response'])
        
        # Pretty print results
        print(f"\n✅ Generated Suite: {result.get('test_suite_name', 'Untitled Suite')}")
        print("-" * 50)
        
        for tc in result.get('test_cases', []):
            print(f"[{tc['id']}] {tc['title']} ({tc['priority']})")
            print(f"Description: {tc['description']}")
            print(f"Expected: {tc['expected_result']}")
            print("Steps:")
            for i, step in enumerate(tc['steps'], 1):
                print(f"  {i}. {step}")
            print("-" * 30)
            
        # Save to file
        filename = f"test_suite_{focus.lower().replace(' ', '_')}.json"
        with open(filename, 'w') as f:
            json.dump(result, f, indent=2)
        print(f"\n💾 Results saved to: {filename}")

    except Exception as e:
        print(f"❌ Error: {str(e)}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="BLAST AI Test Case Generator CLI")
    parser.add_argument("requirement", help="The feature description or requirement")
    parser.add_argument("--focus", default="Functional", choices=["Functional", "Security", "Edge Cases", "Performance"], help="Test focus area")
    parser.add_argument("--model", default="llama3.2", help="Ollama model to use")
    
    args = parser.parse_args()
    generate_test_cases(args.requirement, args.focus, args.model)
