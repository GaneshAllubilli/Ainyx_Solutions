# App Graph Builder

A responsive, interactive "App Graph Builder" UI built as a Frontend Intern Task. Visualize and manage microservice dependency graphs for multiple applications.

## Screenshots

> See the canvas: services display as node cards with resource tabs (CPU, Memory, Disk, Region), synced sliders, status badges, and a provider logo.

## Tech Stack

| Technology | Purpose |
|---|---|
| React + Vite | Core framework + fast dev tooling |
| TypeScript (strict) | Type safety throughout |
| @xyflow/react (ReactFlow v12) | Interactive canvas + node graph |
| Zustand | Global UI state management |
| TanStack Query v5 | Server state + mock data fetching |
| Tailwind CSS v4 | Utility-first styling |
| lucide-react | Icons |

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:5173
```

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # TypeScript check + production build
npm run preview    # Preview production build
npm run lint       # ESLint check
npm run typecheck  # TypeScript type checking only
```

## Key Design Decisions

### State Management
- **Zustand** manages all non-server UI state: `selectedAppId`, `selectedNodeId`, `isMobilePanelOpen`, `activeInspectorTab`, and the ReactFlow `nodes`/`edges` arrays
- ReactFlow state (`nodes`, `edges`, `onNodesChange`, `onEdgesChange`, `onConnect`) lives inside Zustand to enable updating node data from the inspector panel without prop drilling
- Selected node's `activeTab` syncs between the canvas node card and the Node Inspector panel

### Data Fetching
- **TanStack Query** caches `GET /apps` and `GET /apps/:appId/graph` with 5-minute stale time
- Mock data uses `setTimeout` delays (600–800ms) to simulate realistic network latency
- A "Simulate API Error" toggle in the top bar allows testing loading/error UI states
- Graph data is loaded into Zustand store on successful fetch, and `fitView()` runs automatically

### ReactFlow Integration
- Custom `serviceNode` type renders rich node cards with: resource metrics grid, tab selector (CPU/Memory/Disk/Region), synced slider + numeric input, status badge, and cloud provider label
- Delete key (`Delete`/`Backspace`) removes selected nodes and their connected edges
- Clicking the canvas background deselects the active node

### Responsive Design
- Desktop: right panel is always visible (320px sidebar)
- Mobile: right panel becomes a slide-over drawer controlled by `isMobilePanelOpen` in Zustand

## Known Limitations

- The mock API uses in-memory data — reloading the page resets all graph edits
- Node positions are not persisted across app switches (re-fetching resets them)
- The "Add Node" button creates nodes with random positions near the top-left — no grid snapping
- Connecting edges requires dragging from a node handle (source/target ports on the sides)
- The provider AWS "logo" is text-based; real logos would require SVG assets

## Bonus Features Implemented

- ✅ **Add Node** button in the top bar (creates a random service node)
- ✅ **API Error simulation** toggle to test loading/error UI states
- ✅ **Node status** can be changed from inspector (Healthy / Degraded / Down)
- ✅ **Node description** editable from inspector
- ✅ **Cloud provider** selectable from inspector
