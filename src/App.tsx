import { ReactFlowProvider } from "@xyflow/react"
import { Layout } from "@/components/Layout"
import { Canvas } from "@/components/Canvas"
import { RightPanel } from "@/components/RightPanel"

export default function App() {
  return (
    <ReactFlowProvider>
      <Layout
        rail={<div className="text-xs text-muted-foreground">nav</div>}
        canvas={<Canvas />}
        panel={<RightPanel />}
      />
    </ReactFlowProvider>
  )
}