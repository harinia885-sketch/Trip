import { useState, useEffect } from "react";
import axios from "axios";
import { Card }     from "../components/ui/Card";
import { Badge }    from "../components/ui/Badge";
import { Button }   from "../components/ui/Button";
import { StatCard } from "../components/ui/StatCard";
import {
 LIVE_UPDATES, INSIGHTS, JOURNEY_STATS,
  BOOKING_OPTIONS, SAFETY_ACTIONS, MORE_FEATURES,
  WHY_TRIPMATE, COPILOT_SUGGESTIONS,
} from "../data/mockData";

export function SmartPlan({ t }) {
  const [activeRoute, setActiveRoute] = useState(1);
  const [chatInput, setChatInput] = useState("");

  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/routes")
      .then((res) => {
        setRoutes(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    
    <div style={{ display: "flex", height: "100%" }}>

      {/* ── Left / Centre ── */}
      <div style={{ flex: 1, overflowY: "auto" }}>

        {/* Journey Summary */}
        <div
          style={{
            background: t.card,
            borderBottom: `1px solid ${t.border}`,
            padding: "16px 20px",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: "14px",
              marginBottom: "12px",
              color: "#a5b4fc",
            }}
          >
            AI Journey Summary
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "12px",
            }}
          >
            {JOURNEY_STATS.map((s) => (
              <StatCard key={s.label} {...s} t={t} />
            ))}
          </div>
        </div>

        {/* Route List */}
        <div style={{ padding: "20px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "14px",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "15px" }}>
              Top Smart Routes for You
            </div>
            <Button variant="ghost" size="sm">⚖ Compare Routes</Button>
          </div>

          {routes.map((r) => (
            <Card
              key={r.id}
              t={t}
              active={activeRoute === r.id}
              onClick={() => setActiveRoute(r.id)}
              style={{ marginBottom: "14px" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>

                {/* Left: Steps */}
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "14px",
                    }}
                  >
                    <span style={{ fontWeight: 700, fontSize: "14px" }}>Route {r.id}</span>
                    <Badge color={r.badgeColor}>{r.badge}</Badge>
                  </div>

                  {/* Transport steps */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "8px", flexWrap: "wrap" }}>
                    {r.steps.map((step, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ textAlign: "center", minWidth: "60px" }}>
                          <div style={{ fontSize: "28px" }}>{step.icon}</div>
                          <div style={{ fontWeight: 600, fontSize: "12px", color: t.text }}>
                            {step.label}
                          </div>
                          {step.sub && (
                            <div style={{ fontSize: "10px", color: t.muted, maxWidth: "90px", lineHeight: 1.3 }}>
                              {step.sub}
                            </div>
                          )}
                          <div style={{ fontSize: "11px", color: t.muted }}>{step.time}</div>
                        </div>
                        {i < r.steps.length - 1 && (
                          <span style={{ color: t.muted, fontSize: "16px", marginTop: "-12px" }}>→</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Tags Row */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginTop: "12px",
                    }}
                  >
                    <span
                      style={{
                        background: t.input,
                        borderRadius: "6px",
                        padding: "3px 8px",
                        fontSize: "11px",
                        color: t.text,
                      }}
                    >
                      On-time:{" "}
                      <span style={{ color: "#22c55e", fontWeight: 600 }}>{r.onTime}</span>
                    </span>
                    <Badge color={r.delayColor}>◆ {r.delay}</Badge>
                    <Badge color={r.crowdColor}>◆ {r.crowd}</Badge>
                    <span
                      style={{
                        background: t.input,
                        borderRadius: "6px",
                        padding: "3px 8px",
                        fontSize: "11px",
                        color: t.text,
                      }}
                    >
                      {r.seat}
                    </span>
                    {r.tags.map((tag) => (
                      <Badge key={tag} color="#22c55e">{tag}</Badge>
                    ))}
                  </div>
                </div>

                {/* Right: Cost + CTA */}
                <div style={{ textAlign: "right", marginLeft: "16px", flexShrink: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: "20px", color: t.text }}>
                    {r.totalTime}
                  </div>
                  <div style={{ fontSize: "11px", color: t.muted }}>Total Time</div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "20px",
                      color: "#22c55e",
                      marginTop: "8px",
                    }}
                  >
                    {r.totalCost}
                  </div>
                  <div style={{ fontSize: "11px", color: t.muted }}>Total Cost</div>
                  <Button style={{ marginTop: "12px" }} size="md">View Details</Button>
                </div>
              </div>
            </Card>
          ))}

          {/* Smart Travel Insights */}
          <SectionTitle>Smart Travel Insights</SectionTitle>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            {INSIGHTS.map((ins) => (
              <div
                key={ins.title}
                style={{
                  background: t.card,
                  border: `1px solid ${t.border}`,
                  borderRadius: "10px",
                  padding: "12px",
                }}
              >
                <div style={{ fontSize: "20px", marginBottom: "6px" }}>{ins.icon}</div>
                <div style={{ fontWeight: 600, fontSize: "12px", marginBottom: "4px", color: t.text }}>
                  {ins.title}
                </div>
                <div style={{ fontSize: "11px", color: t.muted, lineHeight: 1.5 }}>
                  {ins.desc}
                </div>
              </div>
            ))}
          </div>

          {/* More Features */}
          <SectionTitle>More Features</SectionTitle>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
            {MORE_FEATURES.map((f) => (
              <button
                key={f}
                style={{
                  background: t.card,
                  border: `1px solid ${t.border}`,
                  borderRadius: "8px",
                  padding: "8px 12px",
                  color: t.text,
                  cursor: "pointer",
                  fontSize: "11px",
                  fontFamily: "inherit",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Booking Options */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            {BOOKING_OPTIONS.map((b) => (
              <div
                key={b.label}
                style={{
                  background: t.card,
                  border: `1px solid ${t.border}`,
                  borderRadius: "10px",
                  padding: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: b.color + "22",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    flexShrink: 0,
                  }}
                >
                  {b.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "12px", color: t.text }}>{b.label}</div>
                  <div style={{ fontSize: "11px", color: b.color }}>{b.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Why TripMate */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              padding: "16px 0",
              borderTop: `1px solid ${t.border}`,
              flexWrap: "wrap",
            }}
          >
            {WHY_TRIPMATE.map((w) => (
              <div key={w.title} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "18px" }}>{w.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "12px", color: t.text }}>{w.title}</div>
                  <div style={{ color: t.muted, fontSize: "11px" }}>{w.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div
        style={{
          width: "320px",
          borderLeft: `1px solid ${t.border}`,
          overflowY: "auto",
          background: t.card,
          flexShrink: 0,
        }}
      >
        {/* Map */}
        <div
          style={{
            height: "200px",
            background: "linear-gradient(135deg,#1a2744,#243454)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 320 200">
            <defs>
              <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#f59e0b" />
              </marker>
            </defs>
            {[40, 80, 120, 160].map((y) => (
              <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#ffffff08" strokeWidth="1" />
            ))}
            {[60, 120, 180, 240, 300].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="#ffffff08" strokeWidth="1" />
            ))}
            <polyline
              points="40,80 110,100 200,120 280,150"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="3"
              strokeDasharray="6,4"
              markerEnd="url(#arr)"
            />
            <circle cx="40"  cy="80"  r="8" fill="#ef4444" stroke="#fff" strokeWidth="2" />
            <text   x="50"  y="75"  fill="#fff" fontSize="11" fontWeight="bold">Coimbatore</text>
            <circle cx="200" cy="120" r="7" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
            <text   x="150" y="115"  fill="#fff" fontSize="10">Chennai Central</text>
            <circle cx="280" cy="150" r="7" fill="#22c55e" stroke="#fff" strokeWidth="2" />
            <text   x="240" y="170"  fill="#fff" fontSize="10">Airport</text>
            <text   x="115" y="97"   fontSize="14">🚂</text>
          </svg>
          <div
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              background: "rgba(0,0,0,0.5)",
              borderRadius: "6px",
              padding: "3px 8px",
              fontSize: "11px",
              color: "#22c55e",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#22c55e",
                display: "inline-block",
              }}
            />
            Live
          </div>
        </div>

        {/* AI Copilot */}
        <div style={{ padding: "16px", borderBottom: `1px solid ${t.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                flexShrink: 0,
              }}
            >
              🤖
            </div>
            <div>
              <span style={{ fontWeight: 600, color: t.text }}>AI Commute Copilot</span>
              <span
                style={{
                  marginLeft: "8px",
                  background: "#4f46e5",
                  color: "#fff",
                  fontSize: "9px",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  fontWeight: 700,
                }}
              >
                BETA
              </span>
            </div>
          </div>

          <div
            style={{
              background: t.input,
              borderRadius: "10px",
              padding: "10px 12px",
              marginBottom: "12px",
            }}
          >
            <div style={{ fontWeight: 600, marginBottom: "4px", color: t.text }}>Hi Karthik! 👋</div>
            <div style={{ color: t.muted, fontSize: "12px" }}>
              How can I help you plan your journey?
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "12px" }}>
            {COPILOT_SUGGESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => setChatInput(q)}
                style={{
                  background: t.input,
                  border: `1px solid ${t.border}`,
                  borderRadius: "8px",
                  padding: "5px 10px",
                  color: t.text,
                  cursor: "pointer",
                  fontSize: "11px",
                  fontFamily: "inherit",
                }}
              >
                {q}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask anything…"
              style={{
                flex: 1,
                background: t.input,
                border: `1px solid ${t.border}`,
                borderRadius: "8px",
                padding: "8px 12px",
                color: t.text,
                fontSize: "12px",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
            <button
              style={{
                background: "#4f46e5",
                border: "none",
                borderRadius: "8px",
                padding: "8px 12px",
                color: "#fff",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              🎙
            </button>
          </div>
        </div>

        {/* Live Updates */}
        <div style={{ padding: "16px", borderBottom: `1px solid ${t.border}` }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <span style={{ fontWeight: 600, color: t.text }}>🔴 Live Updates</span>
            <button
              style={{
                background: "none",
                border: "none",
                color: "#6366f1",
                cursor: "pointer",
                fontSize: "12px",
                fontFamily: "inherit",
              }}
            >
              View All →
            </button>
          </div>

          {LIVE_UPDATES.map((u) => (
            <div
              key={u.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: `1px solid ${t.border}`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "13px",
                    color: t.text,
                  }}
                >
                  <span>{u.icon}</span>
                  <span style={{ fontWeight: 600 }}>{u.id}</span>
                </div>
                <div style={{ fontSize: "11px", color: t.muted, marginTop: "2px" }}>
                  {u.msg}
                </div>
              </div>
              <Badge color={u.color}>{u.status}</Badge>
            </div>
          ))}
        </div>

        {/* Safety & SOS */}
        <div style={{ padding: "16px" }}>
          <div style={{ fontWeight: 600, marginBottom: "12px", color: t.text }}>
            Safety & SOS
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px" }}>
            {SAFETY_ACTIONS.map((s) => (
              <button
                key={s.label}
                style={{
                  background: s.color + "22",
                  border: "none",
                  borderRadius: "10px",
                  padding: "10px 4px",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span style={{ fontSize: "20px" }}>{s.icon}</span>
                <span
                  style={{
                    fontSize: "9px",
                    color: s.color,
                    textAlign: "center",
                    fontWeight: 600,
                    lineHeight: 1.3,
                  }}
                >
                  {s.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div style={{ fontWeight: 700, fontSize: "14px", margin: "20px 0 12px" }}>
      {children}
    </div>
  );
}