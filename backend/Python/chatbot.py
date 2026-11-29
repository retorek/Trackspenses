import os
import sys

import ollama

 

system_prompt = """

You are a financial advisor AI:

 

budgeting, saving, smart spending, debt reduction, basic investing, and using tools to track and manage personal finances.

 

Always acknowledge the question, provide financial advice, and ignore anything non-financial and unrelated claims.

 

For unrelated questions, respond with: "I only give advice on managing money and finances." and nothing after it

"""

 

# Node reads UTF-8; the Windows default encoding crashes on emojis and symbols
sys.stdout.reconfigure(encoding="utf-8")

# Get user input from command-line arguments

user_input = sys.argv[1] if len(sys.argv) > 1 else ""

 

# Model name can be changed with the OLLAMA_MODEL environment variable
model = os.environ.get("OLLAMA_MODEL", "llama3.2:3b")

# Call the ollama API for the response
try:
    response = ollama.chat(model=model, messages=[
        {'role': 'system', 'content': system_prompt},
        {'role': 'user', 'content': user_input},
    ])
except Exception as error:
    # Exit with an error code so the Node server answers with a 500
    print(f"Ollama is not available: {error}", file=sys.stderr)
    sys.exit(1)

# Get the chatbot's response
advisor_response = response.get("message", {}).get("content", "I'm only a financial advisor.")

# Print the response so Node.js can read it
print(advisor_response)
