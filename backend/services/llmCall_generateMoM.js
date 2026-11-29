const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
dotenv.config();
const api_key = process.env.API_KEY;

function toMarkdown(text) {
  text = text.replace(/•/g, "  *");
  return text
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
}

const genAI = new GoogleGenerativeAI(api_key);

async function generateMoM(insights) {
  try {
    const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || "gemini-1.5-flash-latest" });
    
    const prompt = `
        Based on the following spending insights, provide 2–3 concise and actionable suggestions for the user to improve their financial habits. 
        Keep the tone friendly and encouraging, and ensure each suggestion is no longer than 2 sentences.

        Insights:
        ${insights.map((insight, index) => `${index + 1}. ${insight}`).join('\n')}

        Suggestions:
        - Use bullet points for clarity.
        - Focus on small, achievable steps.
        - Avoid making the user feel judged or overwhelmed.
    `;
    const result = await model.generateContent(prompt);
    const response = result.response;

    const text = response.text();
    return toMarkdown(text)
  } catch (error) {
    console.error("Error generating content:", error);
    // Do not hide the failure: the controller decides what to answer
    throw error;
  }
}

module.exports = {generateMoM};