import React, { useState } from "react";
import { sendMessage } from "./api";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages([...messages, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const data = await sendMessage(input);
      const botMsg = { sender: "bot", text: data.reply };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      setMessages(prev => [
        ...prev,
        { sender: "bot", text: "Server error. Please try again." }
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>🩺 Healthcare Chatbot</h1>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={msg.sender === "user" ? "user-msg" : "bot-msg"}
          >
            {msg.text}
          </div>
        ))}
        {loading && <div className="bot-msg">Typing...</div>}
      </div>

      <div className="input-box">
        <input
          type="text"
          placeholder="Ask a health-related question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>

      <p className="disclaimer">
        ⚠️ This chatbot does not replace professional medical advice.
      </p>
    </div>
  );
}

export default App;
