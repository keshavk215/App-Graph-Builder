import { useAppStore } from "@/store/useAppStore"
import type { ReactNode } from "react"

export function Layout({
  rail,
  canvas,
  panel,
}: {
  rail: ReactNode
  canvas: ReactNode
  panel: ReactNode
}) {
  const isMobilePanelOpen = useAppStore((s) => s.isMobilePanelOpen)
  const setMobilePanelOpen = useAppStore((s) => s.setMobilePanelOpen)

  return (
    <div className="flex h-screen flex-col">
      <header className="flex h-12 items-center justify-between border-b px-4">
        <span className="font-semibold">App Graph Builder</span>
        <div className="flex items-center gap-2">
          {/* Panel toggle: only visible on small screens */}
          <button
            className="rounded px-2 py-1 text-xs hover:bg-accent md:hidden"
            onClick={() => setMobilePanelOpen(!isMobilePanelOpen)}
          >
            {isMobilePanelOpen ? "Close" : "Panel"}
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="flex w-14 flex-col items-center gap-3 border-r py-3">
          {rail}
        </aside>

        <main className="relative flex-1">{canvas}</main>

        {/* Desktop: static column */}
        <aside className="hidden w-80 border-l md:block">{panel}</aside>

        {/* Mobile: slide-over drawer */}
        <div className="md:hidden">
          <div
            className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
              isMobilePanelOpen ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            onClick={() => setMobilePanelOpen(false)}
          />
          <aside
            className={`fixed right-0 top-0 z-50 h-full w-80 border-l bg-background transition-transform ${
              isMobilePanelOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {panel}
          </aside>
        </div>
      </div>
    </div>
  )
}