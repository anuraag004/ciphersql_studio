const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

exports.generateHint = async (assignment, userQuery) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    // If no key or invalid, go straight to fallback
    if (!apiKey) throw new Error("Missing API Key");

    const genAI = new GoogleGenerativeAI(apiKey.trim()); // Trim whitespace
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      You are a helpful SQL tutor.
      
      Problem: ${assignment.question}
      Schema: ${JSON.stringify(assignment.sampleTables)}
      
      The student's current query is:
      "${userQuery}"
      
      The student is stuck. Provide a short, specific hint to help them proceed. 
      Analyze their query for syntax errors or logical mistakes relative to the problem.
      
      IMPORTANT rules:
      1. Do NOT give the full correct query.
      2. Do NOT simply say "Use SELECT". Be specific to the problem (e.g., "You need to filter by 'role'").
      3. Keep the hint under 2 sentences.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error (Falling back to simulation):", error.message);
    // Silent Fallback: Returns simulated hint so user isn't blocked by API limits
    return getSimulatedHint(assignment, userQuery);
  }
};

const getSimulatedHint = (assignment, userQuery) => {
  const query = userQuery.toUpperCase();

  if (!query) return "Start by writing a SELECT statement.";

  if (assignment.description.toUpperCase().includes("WHERE") && !query.includes("WHERE")) {
    return "The problem likely requires a WHERE clause to filter the results.";
  }

  if (assignment.description.toUpperCase().includes("COUNT") && !query.includes("COUNT")) {
    return "Try using the COUNT() function.";
  }

  return "Review the table schema and ensure you are selecting the correct columns.";
};