export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ padding: "24px 0", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src="/logo.png" alt="Smart Workspace logo" width="28" height="28" />
          <span>&copy; {new Date().getFullYear()} Smart Workspace</span>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 14, color: "var(--muted)" }}>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="/help">Contact</a>
        </div>
      </div>
    </footer>
  )
}
