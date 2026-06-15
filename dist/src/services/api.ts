import type { Node, Edge } from '@xyflow/react';

export interface ServiceNodeData {
  name: string;
  description?: string;
  status: 'Healthy' | 'Degraded' | 'Down';
  provider: 'aws' | 'gcp' | 'azure';
  price: string;
  activeTab: 'CPU' | 'Memory' | 'Disk' | 'Region';
  cpu: number;      // range: 0 - 4
  memory: number;   // range: 0 - 32 (GB)
  disk: number;     // range: 0 - 1000 (GB)
  region: number;   // range: 1 - 8
  [key: string]: any; // for index signatures if needed by reactflow
}

export type CustomNode = Node<ServiceNodeData>;

export interface AppInfo {
  id: string;
  name: string;
  icon: string; // e.g. 'bulb', 'cog', 'rocket', 'clipboard', 'puzzle'
}

export interface GraphData {
  nodes: CustomNode[];
  edges: Edge[];
}

// Global flag to simulate error state
let simulateError = false;

export const setSimulateError = (value: boolean) => {
  simulateError = value;
};

export const getSimulateError = () => {
  return simulateError;
};

// In-memory representation of graphs
const mockGraphs: Record<string, GraphData> = {
  'supertokens-golang': {
    nodes: [
      {
        id: 'node-postgres',
        type: 'serviceNode',
        position: { x: 896, y: 263 },
        data: {
          name: 'Postgres',
          description: 'Primary relational database storing active sessions and user metadata.',
          status: 'Healthy',
          provider: 'aws',
          price: '$0.03/HR',
          activeTab: 'CPU',
          cpu: 0.02,
          memory: 0.05,
          disk: 10.00,
          region: 1,
        },
      },
      {
        id: 'node-redis',
        type: 'serviceNode',
        position: { x: 383, y: 584 },
        data: {
          name: 'Redis',
          description: 'In-memory cache for fast session verification and rate-limiting data.',
          status: 'Down',
          provider: 'aws',
          price: '$0.03/HR',
          activeTab: 'CPU',
          cpu: 0.02,
          memory: 0.05,
          disk: 10.00,
          region: 1,
        },
      },
      {
        id: 'node-auth-api',
        type: 'serviceNode',
        position: { x: 326, y: 201 },
        data: {
          name: 'Auth API Service',
          description: 'Golang core service handling auth tokens and OAuth flow APIs.',
          status: 'Healthy',
          provider: 'aws',
          price: '$0.03/HR',
          activeTab: 'CPU',
          cpu: 0.02,
          memory: 0.05,
          disk: 10.00,
          region: 1,
        },
      },
      {
        id: 'node-mongodb',
        type: 'serviceNode',
        position: { x: 957, y: 647 },
        data: {
          name: 'Mongodb',
          description: 'Document store for audit events and profile metadata.',
          status: 'Down',
          provider: 'aws',
          price: '$0.03/HR',
          activeTab: 'CPU',
          cpu: 0.02,
          memory: 0.05,
          disk: 10.00,
          region: 1,
        },
      },
    ],
    edges: [
      { id: 'edge-1', source: 'node-auth-api', target: 'node-postgres', animated: true },
      { id: 'edge-2', source: 'node-auth-api', target: 'node-redis', animated: true },
      { id: 'edge-3', source: 'node-auth-api', target: 'node-mongodb', animated: true },
    ],
  },
  'supertokens-java': {
    nodes: [
      {
        id: 'node-java-postgres',
        type: 'serviceNode',
        position: { x: 450, y: 200 },
        data: {
          name: 'Postgres DB',
          description: 'PostgreSQL instance running on RDS.',
          status: 'Healthy',
          provider: 'aws',
          price: '$0.03/HR',
          activeTab: 'CPU',
          cpu: 0.02,
          memory: 0.05,
          disk: 10.00,
          region: 1,
        },
      },
      {
        id: 'node-java-core',
        type: 'serviceNode',
        position: { x: 150, y: 200 },
        data: {
          name: 'Java Auth Core',
          description: 'Java enterprise authentication core engine.',
          status: 'Degraded',
          provider: 'gcp',
          price: '$0.06/HR',
          activeTab: 'Memory',
          cpu: 1.2,
          memory: 4.0,
          disk: 50.0,
          region: 4,
        },
      },
    ],
    edges: [
      { id: 'edge-java-1', source: 'node-java-core', target: 'node-java-postgres', animated: true },
    ],
  },
  'supertokens-python': {
    nodes: [
      {
        id: 'node-py-api',
        type: 'serviceNode',
        position: { x: 100, y: 150 },
        data: {
          name: 'FastAPI Service',
          description: 'Python FastAPI server routing OAuth requests.',
          status: 'Healthy',
          provider: 'gcp',
          price: '$0.02/HR',
          activeTab: 'CPU',
          cpu: 0.2,
          memory: 0.5,
          disk: 15.00,
          region: 3,
        },
      },
      {
        id: 'node-py-redis',
        type: 'serviceNode',
        position: { x: 400, y: 150 },
        data: {
          name: 'Redis Cache',
          description: 'Cache for user profile data and rate limiter.',
          status: 'Down',
          provider: 'aws',
          price: '$0.01/HR',
          activeTab: 'Disk',
          cpu: 0.05,
          memory: 0.25,
          disk: 2.0,
          region: 1,
        },
      },
    ],
    edges: [
      { id: 'edge-py-1', source: 'node-py-api', target: 'node-py-redis', animated: false },
    ],
  },
  'supertokens-ruby': {
    nodes: [
      {
        id: 'node-ruby-rails',
        type: 'serviceNode',
        position: { x: 200, y: 100 },
        data: {
          name: 'Rails Webhook',
          description: 'Ruby on Rails service processing auth webhooks.',
          status: 'Healthy',
          provider: 'azure',
          price: '$0.05/HR',
          activeTab: 'CPU',
          cpu: 0.4,
          memory: 2.0,
          disk: 30.0,
          region: 5,
        },
      },
      {
        id: 'node-ruby-db',
        type: 'serviceNode',
        position: { x: 500, y: 100 },
        data: {
          name: 'SQL Server',
          description: 'Azure SQL Database storing user records.',
          status: 'Healthy',
          provider: 'azure',
          price: '$0.12/HR',
          activeTab: 'Memory',
          cpu: 2.0,
          memory: 16.0,
          disk: 250.0,
          region: 5,
        },
      },
    ],
    edges: [
      { id: 'edge-ruby-1', source: 'node-ruby-rails', target: 'node-ruby-db', animated: true },
    ],
  },
  'supertokens-go': {
    nodes: [
      {
        id: 'node-go-gin',
        type: 'serviceNode',
        position: { x: 100, y: 200 },
        data: {
          name: 'Gin Gateway',
          description: 'Go Gin API gateway directing traffic.',
          status: 'Healthy',
          provider: 'aws',
          price: '$0.04/HR',
          activeTab: 'CPU',
          cpu: 0.3,
          memory: 0.5,
          disk: 10.0,
          region: 1,
        },
      },
      {
        id: 'node-go-postgres',
        type: 'serviceNode',
        position: { x: 400, y: 100 },
        data: {
          name: 'Postgres DB',
          description: 'Primary metadata store.',
          status: 'Healthy',
          provider: 'aws',
          price: '$0.03/HR',
          activeTab: 'CPU',
          cpu: 0.02,
          memory: 0.05,
          disk: 10.00,
          region: 1,
        },
      },
      {
        id: 'node-go-mongo',
        type: 'serviceNode',
        position: { x: 400, y: 300 },
        data: {
          name: 'MongoDB',
          description: 'Document store for auditing logs.',
          status: 'Healthy',
          provider: 'gcp',
          price: '$0.03/HR',
          activeTab: 'Disk',
          cpu: 0.5,
          memory: 2.0,
          disk: 100.0,
          region: 3,
        },
      },
    ],
    edges: [
      { id: 'edge-go-1', source: 'node-go-gin', target: 'node-go-postgres', animated: true },
      { id: 'edge-go-2', source: 'node-go-gin', target: 'node-go-mongo', animated: true },
    ],
  },
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const apiClient = {
  async getApps(): Promise<AppInfo[]> {
    await delay(600);
    if (simulateError) {
      throw new Error('Failed to retrieve applications list. Internal Server Error.');
    }
    return [
      { id: 'supertokens-golang', name: 'supertokens-golang', icon: 'bulb' },
      { id: 'supertokens-java', name: 'supertokens-java', icon: 'cog' },
      { id: 'supertokens-python', name: 'supertokens-python', icon: 'rocket' },
      { id: 'supertokens-ruby', name: 'supertokens-ruby', icon: 'clipboard' },
      { id: 'supertokens-go', name: 'supertokens-go', icon: 'puzzle' },
    ];
  },

  async getAppGraph(appId: string): Promise<GraphData> {
    await delay(800);
    if (simulateError) {
      throw new Error(`Failed to load graph for application "${appId}". Network timeout.`);
    }
    const graph = mockGraphs[appId];
    if (!graph) {
      throw new Error(`Application "${appId}" not found.`);
    }
    // Return deep copy so that local mutation doesn't bleed into cache directly without query validation
    return JSON.parse(JSON.stringify(graph));
  },
};
