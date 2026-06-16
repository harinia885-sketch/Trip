import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function Layout({ children, darkMode, setDarkMode, t }) {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: t.bg,
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        color: t.text,
        fontSize: "13px",
        overflow: "hidden",
      }}
    >
      <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} t={t} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Header t={t} />
        <main style={{ flex: 1, overflowY: "auto" }}>
          {children}
        </main>
      </div>
    </div>
  );
}