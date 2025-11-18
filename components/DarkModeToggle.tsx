import { useState, useEffect } from "react";

export default function DarkModeToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (enabled) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [enabled]);

  return (
    <button
      onClick={() => setEnabled(!enabled)}
      className="text-xs px-3 py-1.5 rounded-full border border-soft bg-elevated text-fg hover:bg-accent hover:text-white transition-all"
      style={{ lineHeight: 1.1 }}
      aria-label="toggle dark mode"
    >
      {enabled ? "Dark: ON" : "Dark: OFF"}
    </button>
  );
}
