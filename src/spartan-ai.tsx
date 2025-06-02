import React, { useState, useRef } from "react";
import axios from "axios";
import SearchSystem from "./search_system";
import NavigationBar from "./navbar";
import Header from "./header";
import Footer from "./footer";

interface ChatMessage {
  text: string;
  isUser: boolean;
}

const SpartanAI = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [typingMessage, setTypingMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const question = input.trim();
    if (!question || isLoading) return;

    setMessages((prev) => [...prev, { text: question, isUser: true }]);
    setInput("");
    setIsLoading(true);
    setTypingMessage("");
    scrollToBottom();

    try {
      const res = await axios.post("http://104.255.9.187:15895/query", {
        user_id: "spartan_user_alpha",
        question,
      });

      let reply = res.data?.response || "Sorry, I couldn't get a response.";
      setMessages((prev) => [...prev, { text: "", isUser: false }]);
      let i = 0;

      const typeEffect = () => {
        if (i <= reply.length) {
          setTypingMessage(reply.slice(0, i));
          setMessages((prev) => [
            ...prev.slice(0, prev.length - 1),
            { text: reply.slice(0, i), isUser: false },
          ]);
          i++;
          scrollToBottom();
          setTimeout(typeEffect, 15);
        } else {
          setTypingMessage("");
          setIsLoading(false);
        }
      };
      typeEffect();
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          text: "Error: Could not connect to Spartan AI service.",
          isUser: false,
        },
      ]);
      setTypingMessage("");
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="wrapper">
        <Header />
        <SearchSystem />
        <NavigationBar />

        <div className="page-content">
          <div className="page-container">
            <br />
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  width: "100%",
                  maxWidth: 500,
                  background: "#fff",
                  borderRadius: 12,
                  boxShadow: "0 2px 12px #0001",
                  padding: 0,
                  margin: "0 auto",
                  minHeight: 500,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    borderTopLeftRadius: 12,
                    borderTopRightRadius: 12,
                    background: "#11c29f",
                    color: "#fff",
                    padding: "16px 0",
                    textAlign: "center",
                    fontWeight: 700,
                    fontSize: 20,
                    letterSpacing: 1,
                  }}
                >
                  Spartan AI
                </div>
                <div
                  style={{
                    background: "#fffbe6",
                    color: "#8a6d1b",
                    padding: "8px 16px",
                    fontSize: 14,
                    textAlign: "center",
                    borderBottom: "1px solid #ffe58f",
                  }}
                >
                  ⚠️ The Spartan AI is still learning. It might sometimes say
                  incorrect information or have no information about a unit.
                </div>
                <div
                  style={{
                    flex: 1,
                    overflowY: "auto",
                    padding: "16px 8px 8px 8px",
                    background: "#f9f9f9",
                    minHeight: 300,
                  }}
                >
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        justifyContent: msg.isUser ? "flex-end" : "flex-start",
                        marginBottom: 10,
                      }}
                    >
                      <div
                        style={{
                          background: msg.isUser ? "#11c29f" : "#e6e6e6",
                          color: msg.isUser ? "#fff" : "#222",
                          borderRadius: 16,
                          padding: "10px 16px",
                          maxWidth: "80%",
                          fontSize: 15,
                          whiteSpace: "pre-wrap",
                          boxShadow: msg.isUser
                            ? "0 2px 8px #11c29f22"
                            : "0 2px 8px #0001",
                          fontFamily: "inherit",
                          transition: "background 0.2s",
                        }}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                <form
                  onSubmit={handleSend}
                  style={{
                    display: "flex",
                    borderTop: "1px solid #eee",
                    padding: "10px",
                    background: "#fff",
                    borderBottomLeftRadius: 12,
                    borderBottomRightRadius: 12,
                  }}
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your question..."
                    style={{
                      flex: 1,
                      border: "1px solid #ddd",
                      borderRadius: 8,
                      padding: "10px",
                      fontSize: 15,
                      outline: "none",
                      marginRight: 8,
                    }}
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    style={{
                      background: "#11c29f",
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      padding: "0 18px",
                      fontWeight: 600,
                      fontSize: 15,
                      cursor:
                        isLoading || !input.trim() ? "not-allowed" : "pointer",
                      transition: "background 0.2s",
                    }}
                  >
                    {isLoading ? (
                      <span
                        className="spinner-border spinner-border-sm"
                        style={{
                          width: 18,
                          height: 18,
                          display: "inline-block",
                        }}
                      ></span>
                    ) : (
                      "Send"
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SpartanAI;
