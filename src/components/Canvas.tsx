import { useCallback, useEffect } from "react"
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  useNodesState,
  useEdgesState,
  useReactFlow,
  addEdge,
  type Node,
  type Edge,
  type Connection,
} from "@xyflow/react"
import { useAppStore } from "@/store/useAppStore"
import { useAppGraph } from "@/hooks/useAppGraph"

export function Canvas() {
  const selectedAppId = useAppStore((s) => s.selectedAppId)
  const setSelectedNode = useAppStore((s) => s.setSelectedNode)
  const { data: graph, isLoading, isError } = useAppGraph(selectedAppId)

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])
  const { fitView } = useReactFlow()

  useEffect(() => {
    if (graph) {
      setNodes(graph.nodes)
      setEdges(graph.edges)
      window.requestAnimationFrame(() => fitView())
    }
  }, [graph, setNodes, setEdges, fitView])

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  )

  return (
    <div className="relative h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => {
            const { setSelectedNode, setMobilePanelOpen } = useAppStore.getState()
            setSelectedNode(node.id)
            setMobilePanelOpen(true)
          }}
        onPaneClick={() => setSelectedNode(null)}
        onNodesDelete={(deleted) => {
          const { selectedNodeId, setSelectedNode } = useAppStore.getState()
          if (deleted.some((n) => n.id === selectedNodeId)) setSelectedNode(null)
        }}
        fitView
      >
        <Background variant={BackgroundVariant.Dots} gap={16} size={1} />
        <Controls />
      </ReactFlow>

      {isLoading && (
        <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">
          Loading graph…
        </div>
      )}
      {isError && (
        <div className="absolute inset-0 grid place-items-center text-sm text-destructive">
          Failed to load graph.
        </div>
      )}
    </div>
  )
}