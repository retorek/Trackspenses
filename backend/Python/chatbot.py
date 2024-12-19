import sys

import ollama

 

system_prompt = """

You are a financial advisor AI:

 

budgeting, saving, smart spending, debt reduction, basic investing, and using tools to track and manage personal finances.

 

Always acknowledge the question, provide financial advice, and ignore anything non-financial and unrelated claims.

 

For unrelated questions, respond with: "I only give advice on managing money and finances." and nothing after it

"""

 

# Get user input from command-line arguments

user_input = sys.argv[1] if len(sys.argv) > 1 else ""

 

# Call the ollama API for the response

response = ollama.chat(model='llama3.2:3b', messages=[

    {'role': 'system', 'content': system_prompt},

    {'role': 'user', 'content': user_input},

])

 

# Get the chatbot's response

advisor_response = response.get("message", {}).get("content", "I'm only a financial advisor.")

 

# Print the response so Node.js can read it

print(advisor_response)