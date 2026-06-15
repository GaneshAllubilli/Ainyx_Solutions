import { create } from 'zustand';
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from '@xyflow/react';
import type {
  NodeChange,
  EdgeChange,
  Connection,
  Edge,
} from '@xyflow/react';
import type { CustomNode, ServiceNodeData } from '../services/api';

interface AppState {
  // UI State
  selectedAppId: string;
  selectedNodeId: string | null;
  isMobilePanelOpen: boolean;
  activeInspectorTab: 'CPU' | 'Memory' | 'Disk' | 'Region';
  
  // ReactFlow State
  nodes: CustomNode[];
  edges: Edge[];
  
  // UI Actions
  setSelectedAppId: (appId: string) => void;
  setSelectedNodeId: (nodeId: string | null) => void;
  setMobilePanelOpen: (isOpen: boolean) => void;
  setActiveInspectorTab: (tab: 'CPU' | 'Memory' | 'Disk' | 'Region') => void;
  
  // ReactFlow Actions
  setNodes: (nodes: CustomNode[]) => void;
  setEdges: (edges: Edge[]) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  
  // Custom Node Mutators
  updateNodeData: (nodeId: string, data: Partial<ServiceNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  addNode: (node: CustomNode) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // UI State Defaults
  selectedAppId: 'supertokens-golang',
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'CPU',
  
  // ReactFlow State Defaults
  nodes: [],
  edges: [],
  
  // UI Actions
  setSelectedAppId: (appId) => {
    set({
      selectedAppId: appId,
      selectedNodeId: null, // Reset node selection on app change
    });
  },
  
  setSelectedNodeId: (nodeId) => {
    const node = get().nodes.find((n) => n.id === nodeId);
    set({
      selectedNodeId: nodeId,
      // If a node is selected, sync the inspector's active tab to the node's activeTab
      activeInspectorTab: node ? node.data.activeTab : get().activeInspectorTab,
    });
  },
  
  setMobilePanelOpen: (isOpen) => {
    set({ isMobilePanelOpen: isOpen });
  },
  
  setActiveInspectorTab: (tab) => {
    set({ activeInspectorTab: tab });
    
    // Also sync back to the active node data if a node is selected
    const selectedNodeId = get().selectedNodeId;
    if (selectedNodeId) {
      get().updateNodeData(selectedNodeId, { activeTab: tab });
    }
  },
  
  // ReactFlow Actions
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  
  onNodesChange: (changes) => {
    const nextNodes = applyNodeChanges(changes, get().nodes) as CustomNode[];
    const selectedNodeExists = nextNodes.some((n) => n.id === get().selectedNodeId);
    set({
      nodes: nextNodes,
      selectedNodeId: selectedNodeExists ? get().selectedNodeId : null,
    });
  },
  
  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },
  
  onConnect: (connection) => {
    set({ edges: addEdge({ ...connection, animated: true }, get().edges) });
  },
  
  // Custom Node Mutators
  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              ...data,
            },
          };
        }
        return node;
      }),
    });
  },
  
  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((node) => node.id !== nodeId),
      edges: get().edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
      selectedNodeId: get().selectedNodeId === nodeId ? null : get().selectedNodeId,
    });
  },
  
  addNode: (node) => {
    set({
      nodes: [...get().nodes, node],
    });
  },
}));
