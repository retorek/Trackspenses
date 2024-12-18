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

async function call(categories) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    
    const prompt = `Given this javascript object: ${JSON.stringify(categories)}, How would you describe the spending of this user?`;
    const result = await model.generateContent(prompt);
    const response = result.response;

    const text = response.text();
    //console.log("Generated Text:\n", toMarkdown(text));
    return toMarkdown(text)
  } catch (error) {
    console.error("Error generating content:", error);
  }
}

module.exports = {call};