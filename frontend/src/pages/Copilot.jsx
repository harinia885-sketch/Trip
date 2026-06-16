import { useState, useRef, useEffect } from "react";
import { Button } from "../components/ui/Button";

const QUICK = [
  "Fastest route to airport 🚀",
  "Cheapest route under ₹100 💰",
  "Least crowded route 👥",
  "Safe route for women 👩",
  "Is the metro delayed? 🚇",
  "Best route on rainy day 🌧",
];

const BOT_REPLIES = {
  "Fastest route to airport 🚀":
    "🚀 The fastest route is **Route 1** — Auto (25 min) → Train 12601 (5h 10m) → Metro (20 min) → Walk (5 min). Total: **7h 25m** with 92% on-time probability. Want me to book it?",
  "Cheapest route under ₹100 💰":
    "💰 For under ₹100, try the **Bus + Walk** option from Coimbatore to Erode (₹80). For the full airport journey, the cheapest is **Route 2** at ₹430.",
  "Least crowded route 👥":
    "👥 **Route 1** currently shows Low Crowd levels. Avoid Metro Blue Line between 5–7 PM — it's crowded. Early morning journeys before 9 AM are always less crowded!",
  "Safe route for women 👩":
    "👩 All routes are marked **Women Safe**. I recommend Route 1 — it uses Train 12601 which has a dedicated women's coach. The Metro also has women-only cars. Safety Score: 92%.",
  "Is the metro delayed? 🚇":
    "🚇 Metro Blue Line is currently **on time** but **crowded** between 5 PM – 7 PM. Plan to travel before 4:30 PM or after 7:30 PM for a comfortable ride.",
  "Best route on rainy day 🌧":
    "🌧 On rainy days I recommend **Route 1** — it minimises outdoor exposure. Auto pickup from home → Train → covered Metro station → Airport. Carry an umbrella for the 5-min walk!",
};

export function Copilot({ t }) {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi Karthik! 👋 I'm your AI Commute Copilot. I can help you find the best routes, check live updates, and plan your journey. What can I help you with today?" },
  ]);
  const [input,   setInput]   = useState("");
  const [typing,  setTyping]  = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { from: "user", text }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = BOT_REPLIES[text] ||
        `I'm analysing your query: "${text}". Based on current conditions, I recommend checking Route 1 (Recommended) which has the best balance of time, cost, and safety. Would you like more details?`;
      setTyping(false);
      setMessages(prev => [...prev, { from: "bot", text: reply }]);
    }, 1200);
  };

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>

      {/* Chat Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Header */}
        <div style={{
          padding: "16px 20px",
          background: t.card,
          borderBottom: `1px solid ${t.border}`,
          display: "flex", alignItems: "center", gap: "12px",
        }}>
          <div style={{
            width: "42px", height: "42px", borderRadius: "50%",
            background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px",
          }}>🤖</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "15px", color: t.text }}>AI Commute Copilot</div>
            <div style={{ fontSize: "12px", color: "#22c55e", display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }}/>
              Online — Powered by TripMate AI
            </div>
          </div>
          <div style={{ marginLeft: "auto" }}>
            <span style={{ background: "#4f46e5", color: "#fff", fontSize: "10px", padding: "3px 8px", borderRadius: "4px", fontWeight: 700 }}>BETA</span>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: msg.from === "user" ? "flex-end" : "flex-start",
              gap: "10px",
              alignItems: "flex-end",
            }}>
              {msg.from === "bot" && (
                <div style={{
                  width: "32px", height: "32px", borderRadius: "50%", flexShrink: 0,
                  background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
                }}>🤖</div>
              )}
              <div style={{
                maxWidth: "70%",
                padding: "12px 16px",
                borderRadius: msg.from === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: msg.from === "user"
                  ? "linear-gradient(135deg,#6366f1,#4f46e5)"
                  : t.card,
                border: msg.from === "bot" ? `1px solid ${t.border}` : "none",
                color: msg.from === "user" ? "#fff" : t.text,
                fontSize: "13px",
                lineHeight: 1.6,
              }}>
                {msg.text}
              </div>
              {msg.from === "user" && (
                <div style={{
                  width: "32px", height: "32px", borderRadius: "50%", flexShrink: 0,
                  background: "linear-gradient(135deg,#f59e0b,#d97706)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", color: "#fff", fontWeight: 700,
                }}>K</div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div style={{ display: "flex", alignItems: "flex-end", gap: "10px" }}>
              <div style={{
                width: "32px", height: "32px", borderRadius: "50%",
                background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
              }}>🤖</div>
              <div style={{
                background: t.card, border: `1px solid ${t.border}`,
                borderRadius: "16px 16px 16px 4px", padding: "12px 16px",
                display: "flex", gap: "4px", alignItems: "center",
              }}>
                {[0,1,2].map(i => (
                  <div key={i} style={{
                    width: "7px", height: "7px", borderRadius: "50%", background: "#6366f1",
                    animation: `bounce 1s ease ${i * 0.2}s infinite`,
                  }}/>
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{
          padding: "16px 20px",
          background: t.card,
          borderTop: `1px solid ${t.border}`,
        }}>
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage(input)}
              placeholder="Ask about routes, delays, safety..."
              style={{
                flex: 1, background: t.input, border: `1px solid ${t.border}`,
                borderRadius: "10px", padding: "10px 14px", color: t.text,
                fontSize: "13px", outline: "none", fontFamily: "inherit",
              }}
            />
            <button onClick={() => sendMessage(input)} style={{
              background: "#4f46e5", border: "none", borderRadius: "10px",
              padding: "10px 16px", color: "#fff", cursor: "pointer", fontSize: "18px",
            }}>➤</button>
            <button style={{
              background: t.input, border: `1px solid ${t.border}`, borderRadius: "10px",
              padding: "10px 14px", color: t.text, cursor: "pointer", fontSize: "18px",
            }}>🎙</button>
          </div>
        </div>
      </div>

      {/* Right: Quick Actions */}
      <div style={{
        width: "260px", borderLeft: `1px solid ${t.border}`,
        padding: "20px", background: t.card, overflowY: "auto",
      }}>
        <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "14px", color: t.text }}>
          ⚡ Quick Questions
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {QUICK.map(q => (
            <button key={q} onClick={() => sendMessage(q)} style={{
              background: t.input, border: `1px solid ${t.border}`,
              borderRadius: "10px", padding: "10px 12px",
              color: t.text, cursor: "pointer", fontSize: "12px",
              textAlign: "left", fontFamily: "inherit",
              transition: "border-color 0.2s",
            }}>
              {q}
            </button>
          ))}
        </div>

        <div style={{ marginTop: "24px", fontWeight: 700, fontSize: "14px", marginBottom: "14px", color: t.text }}>
          💡 What I Can Do
        </div>
        {[
          ["🗺","Find best routes"],
          ["⚡","Check live delays"],
          ["💰","Compare fares"],
          ["🌱","Track carbon savings"],
          ["👩","Women safety routes"],
          ["🎫","Help with booking"],
        ].map(([icon, cap]) => (
          <div key={cap} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 0", fontSize: "12px", color: t.muted }}>
            <span>{icon}</span> {cap}
          </div>
        ))}

        <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
        `}</style>
      </div>
    </div>
  );
}