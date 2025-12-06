import React from "react";

export default function CategoryFilter({ category, setCategory }) {
  const options = ["All", "Frontend", "Backend"];
  return (
    <div className="chips" role="tablist" aria-label="Category filters">
      {options.map(opt => {
        const active = category === opt;
        return (
          <button
            key={opt}
            className={`chip ${active ? "active" : ""}`}
            onClick={() => setCategory(opt)}
            aria-pressed={active}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
