import { create } from "zustand"

export type InspectorTab = "config" | "runtime"

interface AppState {
  // the four required state fields
  selectedAppId: string | null
  selectedNodeId: string | null
  isMobilePanelOpen: boolean
  activeInspectorTab: InspectorTab

  // actions
  setSelectedApp: (id: string | null) => void
  setSelectedNode: (id: string | null) => void
  setMobilePanelOpen: (open: boolean) => void
  setActiveInspectorTab: (tab: InspectorTab) => void
}

export const useAppStore = create<AppState>()((set) => ({
  selectedAppId: null,
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: "config",

  setSelectedApp: (id) => set({ selectedAppId: id }),
  setSelectedNode: (id) => set({ selectedNodeId: id }),
  setMobilePanelOpen: (open) => set({ isMobilePanelOpen: open }),
  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
}))