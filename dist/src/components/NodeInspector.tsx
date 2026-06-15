import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { 
  X, 
  Trash2, 
  Settings, 
  Activity
} from 'lucide-react';

export const NodeInspector: React.FC = () => {
  const selectedNodeId = useAppStore((state) => state.selectedNodeId);
  const nodes = useAppStore((state) => state.nodes);
  const updateNodeData = useAppStore((state) => state.updateNodeData);
  const deleteNode = useAppStore((state) => state.deleteNode);
  const setSelectedNodeId = useAppStore((state) => state.setSelectedNodeId);
  
  // Tab within the inspector panel (Config vs Runtime)
  const [inspectorTab, setInspectorTab] = React.useState<'config' | 'runtime'>('config');

  const node = nodes.find((n) => n.id === selectedNodeId);

  if (!node) {
    return null;
  }

  const { name, description, status, provider, activeTab } = node.data;

  // Synced slider math
  const getActiveValue = () => {
    switch (activeTab) {
      case 'CPU': return node.data.cpu;
      case 'Memory': return node.data.memory;
      case 'Disk': return node.data.disk;
      case 'Region': return node.data.region;
    }
  };

  const getActiveRange = () => {
    switch (activeTab) {
      case 'CPU': return { min: 0.0, max: 4.0, step: 0.01, unit: 'Cores' };
      case 'Memory': return { min: 0.0, max: 32.0, step: 0.01, unit: 'GB' };
      case 'Disk': return { min: 0.0, max: 1000.0, step: 1.0, unit: 'GB' };
      case 'Region': return { min: 1, max: 8, step: 1, unit: 'ID' };
    }
  };

  const range = getActiveRange();

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    const key = activeTab.toLowerCase();
    updateNodeData(node.id, { [key]: val });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseFloat(e.target.value);
    if (isNaN(val)) return;
    if (val < range.min) val = range.min;
    if (val > range.max) val = range.max;
    const key = activeTab.toLowerCase();
    updateNodeData(node.id, { [key]: val });
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete node "${name}"?`)) {
      deleteNode(node.id);
    }
  };

  return (
    <div className="flex flex-col rounded-[13px] border border-white/[0.04] bg-black text-zinc-200 shadow-[0_18px_42px_rgba(0,0,0,0.42)]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-zinc-800/60 bg-black">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></div>
          <span className="font-semibold text-sm text-zinc-100 tracking-wide">Node Inspector</span>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setSelectedNodeId(null)}
            className="p-1 text-zinc-500 hover:text-zinc-300 rounded hover:bg-zinc-900 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="flex px-4 py-2 border-b border-zinc-900/50 bg-black">
        <button
          onClick={() => setInspectorTab('config')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold border-b-2 transition duration-200 ${
            inspectorTab === 'config'
              ? 'border-amber-500 text-amber-400'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
          Config
        </button>
        <button
          onClick={() => setInspectorTab('runtime')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold border-b-2 transition duration-200 ${
            inspectorTab === 'runtime'
              ? 'border-amber-500 text-amber-400'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          Runtime
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {inspectorTab === 'config' ? (
          <div className="space-y-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Service Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => updateNodeData(node.id, { name: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-amber-500 font-medium"
              />
            </div>

            {/* Provider */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Cloud Provider</label>
              <select
                value={provider}
                onChange={(e) => updateNodeData(node.id, { provider: e.target.value as any })}
                className="w-full px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-amber-500 font-medium"
              >
                <option value="aws">AWS (Amazon Web Services)</option>
                <option value="gcp">GCP (Google Cloud Platform)</option>
                <option value="azure">Microsoft Azure</option>
              </select>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Description</label>
              <textarea
                value={description || ''}
                rows={4}
                onChange={(e) => updateNodeData(node.id, { description: e.target.value })}
                placeholder="Enter service details..."
                className="w-full px-3 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-amber-500 resize-none"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Status Selector */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 font-semibold">Service Status</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['Healthy', 'Degraded', 'Down'] as const).map((s) => {
                  const isActive = status === s;
                  const getColors = () => {
                    if (!isActive) return 'bg-zinc-900/60 text-zinc-400 hover:bg-zinc-900 border-zinc-800';
                    switch (s) {
                      case 'Healthy': return 'bg-emerald-950/40 text-emerald-400 border-emerald-500/50 shadow-emerald-500/10 shadow-sm';
                      case 'Degraded': return 'bg-amber-950/40 text-amber-400 border-amber-500/50 shadow-amber-500/10 shadow-sm';
                      case 'Down': return 'bg-rose-950/40 text-rose-400 border-rose-500/50 shadow-rose-500/10 shadow-sm';
                    }
                  };
                  return (
                    <button
                      key={s}
                      onClick={() => updateNodeData(node.id, { status: s })}
                      className={`py-2 px-1 text-center text-xs font-semibold rounded-lg border transition duration-150 ${getColors()}`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Hardware Config Resource slider */}
            <div className="space-y-2.5 p-3.5 bg-zinc-900/40 border border-zinc-900 rounded-xl mt-4">
              <div className="flex items-center justify-between border-b border-zinc-800/50 pb-2">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Resource: {activeTab}</span>
                <span className="text-xs font-semibold text-amber-400 bg-amber-950/30 px-2 py-0.5 rounded border border-amber-500/20 font-mono">
                  {range.unit}
                </span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="range"
                  min={range.min}
                  max={range.max}
                  step={range.step}
                  value={getActiveValue()}
                  onChange={handleSliderChange}
                  className="flex-1 h-1 rounded-lg appearance-none cursor-pointer bg-gradient-to-r from-blue-500 via-green-500 to-orange-500 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg"
                />
                <input
                  type="number"
                  min={range.min}
                  max={range.max}
                  step={range.step}
                  value={getActiveValue()}
                  onChange={handleInputChange}
                  className="w-18 px-2 py-1 text-xs text-right bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 font-mono focus:outline-none focus:border-amber-500"
                />
              </div>
              <p className="text-[10px] text-zinc-500 leading-normal pt-1.5">
                Note: Adjusting the slider or typing in the value will immediately apply changes to the active configuration tab on the canvas.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Delete / Actions Footer */}
      <div className="p-4 border-t border-zinc-900 bg-black flex items-center justify-between">
        <button
          onClick={handleDelete}
          className="flex items-center justify-center gap-1.5 px-3 py-2 bg-rose-950/20 border border-rose-900/60 hover:bg-rose-900/30 hover:border-rose-700 text-rose-400 rounded-lg text-xs font-bold transition w-full"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Delete Node
        </button>
      </div>
    </div>
  );
};
