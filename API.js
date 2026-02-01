const API_URL = "https://YOUR-RENDER-BACKEND-URL.onrender.com";

export async function sendMessage(message) {
  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message })
  });

  return response.json();
}
