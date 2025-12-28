const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.log("No API Key found in .env");
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey.trim());
    try {
        // There isn't a direct "listModels" on the instance in newer SDKs, 
        // strictly speaking it's cleaner to try known models or use the API endpoint if available.
        // However, we can try to instantiate a few common ones and see if they throw immediately 
        // or just run a simple prompt.

        // Better approach: Use the raw REST API to list models if SDK doesn't expose it easily,
        // but the SDK usually does via the model manager or just by trying. 
        // Let's try to run a prompt on a few candidates.

        const candidates = [
            "gemini-1.5-flash",
            "gemini-1.5-pro",
            "gemini-1.0-pro",
            "gemini-pro",
            "gemini-2.0-flash-exp"
        ];

        console.log("Testing Model Access...");

        for (const modelName of candidates) {
            process.stdout.write(`Testing ${modelName}... `);
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Hi");
                console.log("✅ SUCCESSS");
            } catch (error) {
                if (error.message.includes("404")) {
                    console.log("❌ 404 Not Found");
                } else if (error.message.includes("429")) {
                    console.log("⚠️ 429 Quota Exceeded (Exists but Limited)");
                } else {
                    console.log(`❌ Error: ${error.message.split(']')[0]}]`); // Shorten error
                }
            }
        }

    } catch (error) {
        console.error("Fatal Error:", error);
    }
}

listModels();
