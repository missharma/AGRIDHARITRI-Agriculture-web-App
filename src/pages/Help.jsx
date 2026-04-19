import React, { useState, useEffect, useRef } from 'react';

const Help = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const chatboxRef = useRef(null);

  useEffect(() => {
    if (chatboxRef.current) {
      chatboxRef.current.scrollTop = chatboxRef.current.scrollHeight;
    }
  }, [messages]);

  const generateBotReply = (msg) => {
    msg = msg.toLowerCase();
    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hello! How can I assist you today?";
    } else if (msg.includes("email")) {
      return "You can reach the developer at support@example.com.";
    } else if (msg.includes("question") || msg.includes("ask")) {
      return "Sure! Please type your question and I'll try to help.";
    } else {
      return "Thanks for your question. Our team will get back to you soon!";
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { sender: "You", text: userMsg }]);
    setInput("");

    setTimeout(() => {
      const reply = generateBotReply(userMsg);
      setMessages((prev) => [...prev, { sender: "Bot", text: reply }]);
    }, 800);
  };

  return (
    <section id="chatbot-section">
      <div className="container">
        <h2>Need Help? Chat with Us</h2>
        <p>Have any questions? Just start typing below!</p>

        <div id="chatbox" ref={chatboxRef} style={{ height: '300px', overflowY: 'auto' }}>
          {messages.map((m, i) => (
            <div key={i} style={{ marginBottom: "10px" }}>
              <strong style={{ color: m.sender === "Bot" ? "#4CAF50" : "#333" }}>{m.sender}: </strong>
              {m.text}
            </div>
          ))}
        </div>

        <form id="chat-form" onSubmit={handleSend}>
          <input
            type="text"
            id="user-input"
            placeholder="Type your question..."
            required
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </section>
  );
};

export default Help;
