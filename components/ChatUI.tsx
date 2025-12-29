"use client";

import { useState } from "react";

type Props = {
  slug: string;
};

type Message = {
  id: number;
  text: string;
  sender: "me" | "them";
};

const ChatUI = ({ slug }: Props) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: `Hi, this is ${slug}`, sender: "them" },
  ]);
  const [text, setText] = useState("");

  const sendMessage = () => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text, sender: "me" },
    ]);

    setText("");
  };

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.header}>
        Chat with {slug}
      </div>

      {/* Messages */}
      <div style={styles.messages}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              ...styles.message,
              alignSelf: msg.sender === "me" ? "flex-end" : "flex-start",
              background: msg.sender === "me" ? "#4f46e5" : "#e5e7eb",
              color: msg.sender === "me" ? "#fff" : "#000",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div style={styles.inputBar}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          style={styles.input}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatUI;

const styles = {
    wrapper: {
      display: "flex",
      flexDirection: "column" as const,
      height: "100%",
      background: "#f9fafb",
    },
    header: {
      padding: "14px 16px",
      fontWeight: 600,
      borderBottom: "1px solid #e5e7eb",
      background: "#fff",
    },
    messages: {
      flex: 1,
      padding: "16px",
      display: "flex",
      flexDirection: "column" as const,
      gap: 10,
      overflowY: "auto" as const,
    },
    message: {
      maxWidth: "70%",
      padding: "10px 14px",
      borderRadius: 16,
      fontSize: 14,
    },
    inputBar: {
      display: "flex",
      padding: 10,
      borderTop: "1px solid #e5e7eb",
      background: "#fff",
    },
    input: {
      flex: 1,
      padding: "10px 12px",
      borderRadius: 20,
      border: "1px solid #d1d5db",
      outline: "none",
      marginRight: 8,
    },
    button: {
      padding: "0 16px",
      borderRadius: 20,
      border: "none",
      background: "#4f46e5",
      color: "#fff",
      cursor: "pointer",
    },
  };
  