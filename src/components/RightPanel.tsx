import { useAppStore } from "@/store/useAppStore"
import { AppSelector } from "./AppSelector"
import { GraphErrorToggle } from "./GraphErrorToggle"
import { Inspector } from "./Inspector"

export function RightPanel() {
  const selectedNodeId = useAppStore((s) => s.selectedNodeId)
  return (
    <div className="flex h-full flex-col">
      <AppSelector />
      <GraphErrorToggle />
      <div className="border-t" />
      <Inspector key={selectedNodeId ?? "none"} />
    </div>
  )
}