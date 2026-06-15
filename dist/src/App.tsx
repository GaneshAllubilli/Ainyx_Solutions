import React, { useEffect, useMemo } from 'react';
import { 
  QueryClient, 
  QueryClientProvider 
} from '@tanstack/react-query';
import { 
  ReactFlow, 
  Background, 
  BackgroundVariant, 
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useAppStore } from './store/useAppStore';
import { useAppGraphQuery } from './services/queries';
import { CustomServiceNode } from './components/CustomServiceNode';
import { AppSelector } from './components/AppSelector';
import { NodeInspector } from './components/NodeInspector';
import { Layout } from './components/Layout';
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import type { CustomNode } from './services/api';

// Create a single QueryClient instance
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

// Canvas content component containing the ReactFlow logic
const FlowCanvas: React.FC = () => {
  const selectedAppId = useAppStore((state) => state.selectedAppId);
  const setSelectedNodeId = useAppStore((state) => state.setSelectedNodeId);
  const addNode = useAppStore((state) => state.addNode);
  
  // ReactFlow Store connection
  const nodes = useAppStore((state) => state.nodes);
  const edges = useAppStore((state) => state.edges);
  const setNodes = useAppStore((state) => state.setNodes);
  const setEdges = useAppStore((state) => state.setEdges);
  const onNodesChange = useAppStore((state) => state.onNodesChange);
  const onEdgesChange = useAppStore((state) => state.onEdgesChange);
  const onConnect = useAppStore((state) => state.onConnect);
  
  // ReactFlow utility hook
  const { fitView } = useReactFlow();

  // Query graph data for active app
  const { data: graphData, isLoading, isError, refetch, error } = useAppGraphQuery(selectedAppId);

  // Load new graph data into Zustand store when queried
  useEffect(() => {
    if (graphData) {
      setNodes(graphData.nodes);
      setEdges(graphData.edges);
    }
  }, [graphData, setNodes, setEdges]);

  // Define custom nodes mapping
  const nodeTypes = useMemo(() => ({
    serviceNode: CustomServiceNode,
  }), []);

  // Handle manual additions
  const handleAddNode = () => {
    const id = `node-service-${Date.now()}`;
    const names = ['GraphQL API', 'Queue Worker', 'Metrics DB', 'Elasticsearch', 'SMTP Gateway'];
    const providers = ['aws', 'gcp', 'azure'] as const;
    const provider = providers[Math.floor(Math.random() * providers.length)];
    const price = `$0.0${Math.floor(Math.random() * 8) + 1}/HR`;
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    
    const newNode: CustomNode = {
      id,
      type: 'serviceNode',
      position: { 
        x: 100 + Math.random() * 200, 
        y: 100 + Math.random() * 200 
      },
      data: {
        name: `${randomName} #${Math.floor(Math.random() * 900) + 100}`,
        description: `Dynamically created ${randomName} service instance. Edit its configurations using the Node Inspector panel.`,
        status: 'Healthy',
        provider,
        price,
        activeTab: 'CPU',
        cpu: 0.1,
        memory: 1.0,
        disk: 20.0,
        region: 1,
      },
    };
    addNode(newNode);
    setSelectedNodeId(newNode.id);
  };

  const handleFitView = () => {
    fitView({ padding: 0.18, duration: 600 });
  };

  const rightSidebar = (
    <div className="flex max-h-[calc(100vh-96px)] flex-col gap-3 overflow-y-auto">
      <AppSelector onAddNode={handleAddNode} />
      <NodeInspector />
    </div>
  );

  // Loading indicator for API calls
  if (isLoading) {
    return (
      <Layout rightSidebar={rightSidebar}>
        <div className="flex flex-col items-center justify-center h-full text-zinc-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Loading App Graph...</span>
        </div>
      </Layout>
    );
  }

  // Error screen for simulated API failures
  if (isError) {
    return (
      <Layout rightSidebar={rightSidebar}>
        <div className="flex flex-col items-center justify-center h-full text-zinc-500 p-8 text-center">
          <AlertCircle className="w-12 h-12 text-rose-500 stroke-[1.5] mb-4" />
          <h2 className="text-lg font-bold text-zinc-200 mb-2">Simulated API Error</h2>
          <p className="text-xs text-zinc-400 max-w-sm mb-6 leading-relaxed">
            {(error as Error).message || 'An unexpected error occurred while fetching project graph.'}
          </p>
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-800 rounded-lg text-xs font-semibold transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry Fetching Graph
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout rightSidebar={rightSidebar} onFitView={handleFitView}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect} 
        nodeTypes={nodeTypes}
        minZoom={0.35}
        maxZoom={1}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={{
          animated: true,
          style: { stroke: '#243041', strokeWidth: 1.5 },
        }}
        deleteKeyCode={['Backspace', 'Delete']}
        onNodeClick={(_, node) => setSelectedNodeId(node.id)}
        onPaneClick={() => setSelectedNodeId(null)}
        className="bg-[#111315]"
      >
        <Background 
          color="#25282d" 
          variant={BackgroundVariant.Dots} 
          gap={24} 
          size={1.4} 
        />
      </ReactFlow>
    </Layout>
  );
};

// Main application wrapping ReactFlowProvider and TanStack Query client
const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactFlowProvider>
        <FlowCanvas />
      </ReactFlowProvider>
    </QueryClientProvider>
  );
};

export default App;
