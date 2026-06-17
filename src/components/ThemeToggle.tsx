import { useState } from "react"

export function ThemeToggle() {
  const [dark, setDark] = useState(
    () => document.documentElement.classList.contains("dark"),
  )
  return (
    <button
      className="rounded px-2 py-1 text-xs hover:bg-accent"
      onClick={() => {
        const next = !dark
        document.documentElement.classList.toggle("dark", next)
        setDark(next)
      }}
    >
      {dark ? "Light" : "Dark"}
    </button>
  )
}