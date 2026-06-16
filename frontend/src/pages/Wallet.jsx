import { useState } from "react";
import { Card }   from "../components/ui/Card";
import { Badge }  from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

const PASSES = [
  { name: "Monthly Metro Pass", valid: "31 May 2025", rides: "28 left", color: "#6366f1", icon: "🚇" },
  { name: "Train Season Pass",  valid: "30 Jun 2025", rides: "12 left", color: "#f59e0b", icon: "🚂" },
];

const TRANSACTIONS = [
  { desc: "Route 1 — CBE→CHN Airport", date: "24 May", amount: -620, type: "debit" },
  { desc: "Wallet Recharge",           date: "22 May", amount: +1000,type: "credit" },
  { desc: "Route 2 — CBE→CHN Airport", date: "10 May", amount: -430, type: "debit" },
  { desc: "Cashback — Monthly Pass",   date: "01 May", amount: +50,  type: "credit" },
  { desc: "Chennai → Madurai Train",   date: "02 May", amount: -350, type: "debit" },
];

export function Wallet({ t }) {
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div style={{ padding: "20px", display: "flex", gap: "20px" }}>

      {/* Left */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>

        {/* Wallet Balance Card */}
        <div style={{
          background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
          borderRadius: "16px", padding: "24px",
          boxShadow: "0 8px 32px rgba(99,102,241,0.4)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>TripMate Wallet Balance</div>
              <div style={{ fontSize: "42px", fontWeight: 700, color: "#fff" }}>₹2,450</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)", marginTop: "6px" }}>Last used: 24 May 2025</div>
            </div>
            <div style={{ fontSize: "48px", opacity: 0.6 }}>💳</div>
          </div>
          <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
            <button onClick={() => setShowAdd(!showAdd)} style={{
              flex: 1, padding: "10px", background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.3)", borderRadius: "8px",
              color: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: "13px", fontWeight: 600,
            }}>+ Add Money</button>
            <button style={{
              flex: 1, padding: "10px", background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.3)", borderRadius: "8px",
              color: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: "13px", fontWeight: 600,
            }}>↗ Send</button>
          </div>
        </div>

        {/* Add Money Panel */}
        {showAdd && (
          <Card t={t} style={{ padding: "16px" }}>
            <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "12px", color: t.text }}>💳 Add Money</div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
              {[200, 500, 1000, 2000].map(amt => (
                <button key={amt} style={{
                  padding: "8px 16px", background: t.input, border: `1px solid ${t.border}`,
                  borderRadius: "8px", color: t.text, cursor: "pointer", fontFamily: "inherit",
                  fontSize: "13px", fontWeight: 600,
                }}>₹{amt}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <input placeholder="Enter custom amount" style={{
                flex: 1, background: t.input, border: `1px solid ${t.border}`,
                borderRadius: "8px", padding: "10px 12px", color: t.text,
                fontSize: "13px", outline: "none", fontFamily: "inherit",
              }}/>
              <Button>Pay Now</Button>
            </div>
          </Card>
        )}

        {/* Transactions */}
        <Card t={t} style={{ padding: "20px" }}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "16px", color: t.text }}>📋 Recent Transactions</div>
          {TRANSACTIONS.map((tx, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "10px 0",
              borderBottom: i < TRANSACTIONS.length - 1 ? `1px solid ${t.border}` : "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "10px",
                  background: tx.type === "credit" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
                }}>
                  {tx.type === "credit" ? "↙" : "↗"}
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: t.text }}>{tx.desc}</div>
                  <div style={{ fontSize: "11px", color: t.muted }}>{tx.date}</div>
                </div>
              </div>
              <div style={{
                fontWeight: 700, fontSize: "15px",
                color: tx.type === "credit" ? "#22c55e" : "#ef4444",
              }}>
                {tx.type === "credit" ? "+" : ""}₹{Math.abs(tx.amount)}
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Right: Passes */}
      <div style={{ width: "280px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ fontWeight: 700, fontSize: "14px", color: t.text }}>🎫 My Passes</div>

        {PASSES.map(p => (
          <div key={p.name} style={{
            background: `linear-gradient(135deg,${p.color}33,${p.color}11)`,
            border: `1px solid ${p.color}44`,
            borderRadius: "14px", padding: "16px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <span style={{ fontSize: "28px" }}>{p.icon}</span>
              <Badge color={p.color}>Active</Badge>
            </div>
            <div style={{ fontWeight: 700, fontSize: "15px", color: t.text, marginBottom: "4px" }}>{p.name}</div>
            <div style={{ fontSize: "12px", color: t.muted }}>Valid till: {p.valid}</div>
            <div style={{ fontSize: "12px", color: p.color, fontWeight: 600, marginTop: "4px" }}>{p.rides}</div>
          </div>
        ))}

        <Button fullWidth variant="ghost">+ Buy New Pass</Button>

        {/* Reward Points */}
        <div style={{
          background: "linear-gradient(135deg,rgba(245,158,11,0.15),rgba(245,158,11,0.05))",
          border: "1px solid rgba(245,158,11,0.3)",
          borderRadius: "14px", padding: "16px",
        }}>
          <div style={{ fontSize: "28px", marginBottom: "8px" }}>🏅</div>
          <div style={{ fontWeight: 700, fontSize: "20px", color: "#f59e0b" }}>140 Points</div>
          <div style={{ fontSize: "12px", color: t.muted, marginTop: "4px" }}>= ₹14 cashback</div>
          <Button style={{ marginTop: "12px" }} size="sm" variant="ghost">Redeem Points</Button>
        </div>
      </div>
    </div>
  );
}
export default Wallet;