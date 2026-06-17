# App Graph Builder

A small "App Graph Builder" UI: a ReactFlow canvas of service nodes with a
per-node inspector, mock-API data fetching, and a responsive layout.

## Setup
1. `npm install`
2. `npm run dev` — open the printed localhost URL

Scripts: `dev`, `build`, `preview`, `lint`, `typecheck`.

## Stack
React + Vite, TypeScript (strict), ReactFlow (@xyflow/react), shadcn/ui,
TanStack Query, Zustand.

## Key decisions
- **State ownership.** Four owners, each a different slice: TanStack Query
  holds server data (apps list, per-app graph); Zustand holds global UI state
  (selected app/node, mobile panel, active tab); ReactFlow owns the live,
  editable graph; component-local state holds in-progress text input.
- **Seeding boundary.** The graph query is the source of truth on load and
  seeds ReactFlow once per app change (keyed effect). After that, drags/edits
  live in ReactFlow and never flow back to the query, so a refetch never
  clobbers edits and a drag never triggers a refetch.
- **Synced slider/input.** Both bind to `node.data.cpu` via `updateNodeData`,
  so they stay in sync through a single source rather than mirroring each other.
- **Text inputs** use a local mirror (reset via `key={selectedNodeId}`) to
  avoid cursor jumps from async data round-trips.
- **Mock API.** `setTimeout`-based Promises with simulated latency; error state
  is a toggle that invalidates the graph query to force a failing refetch.

## Known limitations
- The name input's local mirror assumes it's the only editor of `label`.
- Error simulation is global, not per-app.
- Layout matches the reference structurally, not pixel-for-pixel.