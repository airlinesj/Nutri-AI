const API_KEY = "AIzaSyDe_x1_to19PQv8sRjwIidwDjEfWtL6FCY";
const LIST_MODELS_URL = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

async function listModels() {
    try {
        const response = await fetch(LIST_MODELS_URL);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error.message || "Failed to list models");
        console.log("Available models:", data);
    } catch (error) {
        console.error("Error listing models:", error);
    }
}

listModels();
