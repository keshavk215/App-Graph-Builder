import { useApps } from "@/hooks/useApps"
import { useAppStore } from "@/store/useAppStore"
import { useEffect } from "react"

export function AppSelector() {
  const { data: apps, isLoading, isError } = useApps()
  const selectedAppId = useAppStore((s) => s.selectedAppId)
  const setSelectedApp = useAppStore((s) => s.setSelectedApp)

  useEffect(() => {
    if (apps && apps.length > 0 && !selectedAppId) {
      setSelectedApp(apps[0].id)
    }
  }, [apps, selectedAppId, setSelectedApp])

  if (isLoading) {
    return <div className="p-4 text-sm text-muted-foreground">Loading apps…</div>
  }
  if (isError) {
    return <div className="p-4 text-sm text-destructive">Failed to load apps.</div>
  }


  return (
    <ul className="p-2">
      {apps?.map((app) => (
        <li key={app.id}>
          <button
            onClick={() => setSelectedApp(app.id)}
            className={`w-full rounded px-2 py-1 text-left text-sm ${
              app.id === selectedAppId ? "bg-accent" : "hover:bg-accent/50"
            }`}
          >
            {app.name}
          </button>
        </li>
      ))}
    </ul>
  )
}