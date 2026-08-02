import { useState } from "react";
import { Bot, Send, X } from "lucide-react";
import styles from "./AIChat.module.css";

export default function AIChat() {
  const [open, setOpen] = useState(false);

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hello! I'm Eventix AI. Ask me anything about events, tickets or venues.",
    },
  ]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    setMessage("");

    try {
      // Backend hazır olanda buraya API gələcək

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: "I'm still under development. Soon I'll answer using Eventix AI 🤖",
          },
        ]);
      }, 700);
    } catch (err) {
      console.log(err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <>
      {!open && (
        <button
          className={styles.chatButton}
          onClick={() => setOpen(true)}
        >
          <Bot size={28} />
        </button>
      )}

      {open && (
        <div className={styles.chatBox}>
          <div className={styles.header}>
            <div>
              <h3>Eventix AI</h3>
              <span>Always ready to help</span>
            </div>

            <button
              className={styles.closeBtn}
              onClick={() => setOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div className={styles.messages}>
            {messages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.sender === "user"
                    ? styles.userMessage
                    : styles.aiMessage
                }
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className={styles.footer}>
            <input
              type="text"
              placeholder="Ask Eventix AI..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button onClick={sendMessage}>
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}