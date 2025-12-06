import React from "react";

export default function Modal({ open, onClose, course }) {
  if (!open) return null;
  const c = course || { name: "Course", category: "-", level: "-", duration: "-" };

  return (
    <div className="modal-wrap" onClick={typeof onClose === "function" ? onClose : () => {}} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: 0 }}>{c.name}</h2>
          <button onClick={typeof onClose === "function" ? onClose : () => {}} style={{ border: "none", background: "transparent", fontSize: 20, cursor: "pointer" }} aria-label="Close">✕</button>
        </div>

        <div style={{ color: "var(--muted)", marginTop: 10 }}>
          <p><strong>Category:</strong> {c.category}</p>
          <p><strong>Level:</strong> {c.level}</p>
          <p><strong>Duration:</strong> {c.duration}</p>
        </div>

        <hr style={{ borderColor: "var(--border)", margin: "14px 0" }} />

        <p style={{ color: "#334155" }}>
          Short description placeholder. Add topics, instructor info or a link to enroll when available.
        </p>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
          <button onClick={typeof onClose === "function" ? onClose : () => {}} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid var(--border)", background: "white" }}>Close</button>
        </div>
      </div>
    </div>
  );
}
