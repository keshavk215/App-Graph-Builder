import type { Edge, Node } from "@xyflow/react"

export interface App {
  id: string
  name: string
}

export interface GraphData {
  nodes: Node[]
  edges: Edge[]
}

const APPS: App[] = [
  { id: "supertokens-golang", name: "supertokens-golang" },
  { id: "supertokens-java", name: "supertokens-java" },
  { id: "supertokens-python", name: "supertokens-python" },
]

const GRAPHS: Record<string, GraphData> = {
  "supertokens-golang": {
  nodes: [
    { id: "n1", position: { x: 0, y: 0 }, data: { label: "Postgres", status: "healthy", cpu: 20 } },
    { id: "n2", position: { x: 220, y: 80 }, data: { label: "Redis", status: "degraded", cpu: 55 } },
    { id: "n3", position: { x: 110, y: 200 }, data: { label: "Mongodb", status: "down", cpu: 90 } },
  ],
  edges: [
    { id: "e1-2", source: "n1", target: "n2" },
    { id: "e1-3", source: "n1", target: "n3" },
  ],
},
  "supertokens-java": {
    nodes: [
      { id: "n1", position: { x: 0, y: 0 }, data: { label: "Postgres" } },
      { id: "n2", position: { x: 200, y: 120 }, data: { label: "Kafka" } },
    ],
    edges: [{ id: "e1-2", source: "n1", target: "n2" }],
  },
  "supertokens-python": {
    nodes: [
      { id: "n1", position: { x: 0, y: 0 }, data: { label: "Postgres" } },
      { id: "n2", position: { x: 220, y: 60 }, data: { label: "Redis" } },
      { id: "n3", position: { x: 220, y: 180 }, data: { label: "Celery" } },
    ],
    edges: [
      { id: "e1-2", source: "n1", target: "n2" },
      { id: "e2-3", source: "n2", target: "n3" },
    ],
  },
}

function delay<T>(value: T, ms = 600): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

export function fetchApps(): Promise<App[]> {
  return delay(APPS)
}

let graphShouldFail = false

export function setGraphFailure(value: boolean) {
  graphShouldFail = value
}

export function fetchAppGraph(appId: string): Promise<GraphData> {
    const graph = GRAPHS[appId]
    if (!graph) return Promise.reject(new Error(`No graph for ${appId}`))
    if (graphShouldFail) {
      return new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Simulated failure")), 400),
      )
    }
    return delay(graph)
  }





