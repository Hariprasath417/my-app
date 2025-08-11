export default function LiveIndicator({ status = "available" }) {
  const color = status === "available" ? "#22c55e" : status === "reserved" ? "#f59e0b" : "#ef4444"
  const label = status.charAt(0).toUpperCase() + status.slice(1)
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <span
        style={{
          display: "inline-block",
          width: 10,
          height: 10,
          borderRadius: 999,
          background: color,
          boxShadow: `0 0 0 6px ${color}20`,
        }}
        className={status === "available" ? "pulse" : ""}
      />
      <span style={{ fontSize: 12, color: "var(--muted)" }}>{label}</span>
    </div>
  )
}
