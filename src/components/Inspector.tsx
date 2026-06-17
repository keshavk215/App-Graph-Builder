import { useState } from "react"
import { useNodesData, useReactFlow } from "@xyflow/react"
import { useAppStore, type InspectorTab } from "@/store/useAppStore"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

type NodeStatus = "healthy" | "degraded" | "down"

const STATUS_LABEL: Record<NodeStatus, string> = {
  healthy: "Healthy",
  degraded: "Degraded",
  down: "Down",
}
const STATUS_VARIANT: Record<NodeStatus, "default" | "secondary" | "destructive"> = {
  healthy: "default",
  degraded: "secondary",
  down: "destructive",
}

export function Inspector() {
  const selectedNodeId = useAppStore((s) => s.selectedNodeId)
  const activeTab = useAppStore((s) => s.activeInspectorTab)
  const setActiveTab = useAppStore((s) => s.setActiveInspectorTab)

  const nodeData = useNodesData(selectedNodeId ?? "")
  const { updateNodeData } = useReactFlow()

  // local mirrors for free text — initialized once per mount (per node, via key)
  const [name, setName] = useState(() => String(nodeData?.data.label ?? ""))
  const [description, setDescription] = useState(() =>
    String(nodeData?.data.description ?? ""),
  )

  if (!selectedNodeId || !nodeData) {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        Select a node to inspect it.
      </div>
    )
  }

  const id = selectedNodeId
  const data = nodeData.data
  const status = (data.status as NodeStatus) ?? "healthy"
  const cpu = Number(data.cpu ?? 0)

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Service Node</h2>
        <Badge variant={STATUS_VARIANT[status]}>{STATUS_LABEL[status]}</Badge>
      </div>

      <div className="space-y-1">
        <label className="text-xs text-muted-foreground">Name</label>
        <Input
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            updateNodeData(id, { label: e.target.value })
          }}
        />
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as InspectorTab)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="config">Config</TabsTrigger>
          <TabsTrigger value="runtime">Runtime</TabsTrigger>
        </TabsList>

        <TabsContent value="config" className="space-y-4 pt-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs text-muted-foreground">CPU</label>
              <Input
                type="number"
                min={0}
                max={100}
                value={cpu}
                onChange={(e) => {
                  const next = Math.min(100, Math.max(0, Number(e.target.value)))
                  updateNodeData(id, { cpu: next })
                }}
                className="h-8 w-20"
              />
            </div>
            <Slider
              min={0}
              max={100}
              step={1}
              value={[cpu]}
              onValueChange={([v]) => updateNodeData(id, { cpu: v })}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Description</label>
            <Textarea
              value={description}
              onChange={(e) => {
                setDescription(e.target.value)
                updateNodeData(id, { description: e.target.value })
              }}
            />
          </div>
        </TabsContent>

        <TabsContent value="runtime" className="space-y-2 pt-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status</span>
            <span>{STATUS_LABEL[status]}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">CPU</span>
            <span>{cpu}%</span>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}