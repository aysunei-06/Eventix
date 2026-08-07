import { useState, useRef, useEffect } from "react";
import { MessagesSquare, Send, X } from "lucide-react";
import styles from "./AIChat.module.css";
import chatService from "../../services/chatService";

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hello! I'm Eventix AI. Ask me anything about events, tickets or venues.",
    },
  ]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const sendMessage = async () => {
    const text = message.trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { sender: "user", text }]);
    setMessage("");
    setLoading(true);

    try {
      const answer = await chatService.ask(text);
      setMessages((prev) => [...prev, { sender: "ai", text: answer }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {!open && (
        <button
          className={styles.chatButton}
          onClick={() => setOpen(true)}
          aria-label="Open Eventix AI Chat"
        >
          <MessagesSquare size={24} />
          <span className={styles.onlineBadge} />
        </button>
      )}

      {open && (
        <div className={styles.chatBox}>
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.headerInfo}>
              <div className={styles.headerAvatar}>
                <MessagesSquare size={18} />
              </div>
              <div>
                <h3>Eventix AI</h3>
                <span className={styles.statusText}>
                  <span className={styles.dot} /> Active now
                </span>
              </div>
            </div>

            <button
              className={styles.closeBtn}
              onClick={() => setOpen(false)}
              aria-label="Close Chat"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Area */}
          <div className={styles.messages}>
            {messages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.sender === "user"
                    ? styles.userMessageRow
                    : styles.aiMessageRow
                }
              >
                {msg.sender === "ai" && (
                  <div className={styles.aiMsgAvatar}>
                    <MessagesSquare size={12} />
                  </div>
                )}
                <div
                  className={
                    msg.sender === "user"
                      ? styles.userMessage
                      : styles.aiMessage
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className={styles.aiMessageRow}>
                <div className={styles.aiMsgAvatar}>
                  <MessagesSquare size={12} />
                </div>
                <div className={styles.aiMessage}>
                  <div className={styles.typingIndicator}>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input */}
          <div className={styles.footer}>
            <input
              type="text"
              placeholder="Ask Eventix AI..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button
              className={styles.sendBtn}
              onClick={sendMessage}
              disabled={!message.trim()}
              aria-label="Send Message"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}