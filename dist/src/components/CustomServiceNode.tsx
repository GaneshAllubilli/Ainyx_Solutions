import React from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { 
  Database, 
  Cpu, 
  HardDrive, 
  Settings, 
  CheckCircle2, 
  AlertTriangle, 
  FileCode2,
  Server,
  Layers3,
  Leaf,
  Lightbulb
} from 'lucide-react';
import type { CustomNode } from '../services/api';
import { useAppStore } from '../store/useAppStore';

export const CustomServiceNode: React.FC<NodeProps<CustomNode>> = ({ id, data, selected }) => {
  const updateNodeData = useAppStore((state) => state.updateNodeData);
  const setSelectedNodeId = useAppStore((state) => state.setSelectedNodeId);
  const activeTab = data.activeTab || 'CPU';

  // Helper to choose the service icon
  const getIcon = () => {
    const name = data.name.toLowerCase();
    if (name.includes('postgres') || name.includes('sql') || name.includes('db')) {
      return <Database className="h-5 w-5 text-[#336791]" />;
    }
    if (name.includes('redis') || name.includes('cache')) {
      return <Layers3 className="h-5 w-5 text-[#dc382d]" />;
    }
    if (name.includes('mongo')) {
      return <Leaf className="h-5 w-5 fill-[#4faa41] text-[#4faa41]" />;
    }
    if (name.includes('api') || name.includes('gateway') || name.includes('core')) {
      return <Lightbulb className="h-5 w-5 text-[#625cff]" />;
    }
    return <FileCode2 className="h-5 w-5 text-zinc-500" />;
  };

  // Helper for status badge
  const getStatusBadge = () => {
    switch (data.status) {
      case 'Healthy':
        return (
          <span className="flex h-[30px] items-center gap-1 rounded-[5px] bg-[#053d1f] px-3 text-[14px] font-bold text-[#18e47c]">
            <CheckCircle2 className="h-4 w-4" />
            Success
          </span>
        );
      case 'Degraded':
        return (
          <span className="flex h-[30px] items-center gap-1 rounded-[5px] bg-[#3f2b06] px-3 text-[14px] font-bold text-[#f8c24a]">
            <AlertTriangle className="h-4 w-4" />
            Degraded
          </span>
        );
      case 'Down':
        return (
          <span className="flex h-[30px] items-center gap-1 rounded-[5px] bg-[#3a1112] px-3 text-[14px] font-bold text-[#ff4b4b]">
            <AlertTriangle className="h-4 w-4" />
            Error
          </span>
        );
      default:
        return null;
    }
  };

  // Helper for provider logo
  const getProviderLogo = () => {
    switch (data.provider) {
      case 'aws':
        return (
          <div className="relative h-[36px] w-[56px] text-[#ff9900]" aria-label="AWS">
            <span className="absolute right-0 top-0 text-[24px] font-bold leading-none tracking-[-0.06em]">aws</span>
            <svg className="absolute bottom-0 right-0 h-[14px] w-[44px]" viewBox="0 0 52 17" fill="none" aria-hidden="true">
              <path d="M2 5C14.5 16 33 18 50 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M43 3L50 5L47 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        );
      case 'gcp':
        return <span className="text-[18px] font-bold text-zinc-300">GCP</span>;
      case 'azure':
        return <span className="text-[18px] font-bold text-blue-400">Azure</span>;
      default:
        return null;
    }
  };

  // Sync tab active values
  const getActiveValue = () => {
    switch (activeTab) {
      case 'CPU': return data.cpu;
      case 'Memory': return data.memory;
      case 'Disk': return data.disk;
      case 'Region': return data.region;
    }
  };

  const getActiveRange = () => {
    switch (activeTab) {
      case 'CPU': return { min: 0.0, max: 4.0, step: 0.01, unit: '' };
      case 'Memory': return { min: 0.0, max: 32.0, step: 0.01, unit: ' GB' };
      case 'Disk': return { min: 0.0, max: 1000.0, step: 1.0, unit: ' GB' };
      case 'Region': return { min: 1, max: 8, step: 1, unit: '' };
    }
  };

  const activeRange = getActiveRange();

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = parseFloat(event.target.value);
    updateNodeValue(nextValue);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    let nextValue = parseFloat(event.target.value);
    if (isNaN(nextValue)) return;
    if (nextValue < activeRange.min) nextValue = activeRange.min;
    if (nextValue > activeRange.max) nextValue = activeRange.max;
    updateNodeValue(nextValue);
  };

  const updateNodeValue = (nextValue: number) => {
    const key = activeTab.toLowerCase();
    updateNodeData(id, { [key]: nextValue });
  };

  const selectTab = (tab: 'CPU' | 'Memory' | 'Disk' | 'Region') => {
    updateNodeData(id, { activeTab: tab });
  };

  const formatDecimal = (value: number) => value.toFixed(2);

  const metrics = [
    { label: 'CPU', value: formatDecimal(data.cpu) },
    { label: 'Memory', value: `${formatDecimal(data.memory)} GB` },
    { label: 'Disk', value: `${formatDecimal(data.disk)} GB` },
    { label: 'Region', value: `${data.region}` },
  ];

  const getTabIcon = (tab: 'CPU' | 'Memory' | 'Disk' | 'Region') => {
    switch (tab) {
      case 'CPU': return <Cpu className="h-[17px] w-[17px]" />;
      case 'Memory': return <Server className="h-[17px] w-[17px]" />;
      case 'Disk': return <HardDrive className="h-[17px] w-[17px]" />;
      case 'Region': return <Database className="h-[17px] w-[17px]" />;
    }
  };

  return (
    <div 
      className={`w-[444px] rounded-[13px] border bg-black px-[23px] pb-[10px] pt-[20px] text-white shadow-[0_8px_0_rgba(0,0,0,0.22),0_18px_44px_rgba(0,0,0,0.38)] transition-all duration-200 ${
        selected ? 'border-[#2f62ff] ring-2 ring-[#2f62ff]/25' : 'border-white/[0.03] hover:border-white/10'
      }`}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedNodeId(id);
      }}
    >
      {/* Handles */}
      <Handle 
        type="target" 
        position={Position.Left} 
        className="!left-[-6px] !h-[12px] !w-[12px] !rounded-full !border-2 !border-[#2f62ff] !bg-black !opacity-100 shadow-[0_0_0_3px_rgba(47,98,255,0.16)] transition hover:!bg-[#2f62ff]" 
      />
      <Handle 
        type="source" 
        position={Position.Right} 
        className="!right-[-6px] !h-[12px] !w-[12px] !rounded-full !border-2 !border-[#2f62ff] !bg-black !opacity-100 shadow-[0_0_0_3px_rgba(47,98,255,0.16)] transition hover:!bg-[#2f62ff]" 
      />

      <div className="flex items-center justify-between">
        <div className="flex min-w-0 items-center gap-[10px]">
          <div className="flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-[7px] bg-white">
            {getIcon()}
          </div>
          <span className="truncate text-[16px] font-bold tracking-[-0.01em] text-white">{data.name}</span>
        </div>
        <div className="flex items-center gap-[12px]">
          <span className="flex h-[36px] items-center rounded-[8px] border border-[#00db65] bg-transparent px-[9px] text-[13px] font-medium text-[#00db65]">
            {data.price}
          </span>
          <button className="flex h-[36px] w-[36px] items-center justify-center rounded-[8px] bg-[#12203a] text-white transition hover:bg-[#172845]">
            <Settings className="h-[19px] w-[19px]" />
          </button>
        </div>
      </div>

      <div className="mt-[27px] grid grid-cols-4 text-center">
        {metrics.map((metric) => (
          <span key={metric.label} className="text-[13px] font-medium leading-none text-white">
            {metric.value}
          </span>
        ))}
      </div>

      <div className="mt-[11px] flex h-[36px] justify-between rounded-[7px] bg-[#131c2f] p-0">
        {(['CPU', 'Memory', 'Disk', 'Region'] as const).map((tab) => {
          const isTabActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={(event) => {
                event.stopPropagation();
                selectTab(tab);
              }}
              className={`flex flex-1 items-center justify-center gap-[6px] rounded-[7px] text-[13px] font-medium transition duration-150 ${
                isTabActive
                  ? 'bg-white text-black shadow-sm'
                  : 'text-white/90 hover:bg-white/5'
              }`}
            >
              {getTabIcon(tab)}
              {tab}
            </button>
          );
        })}
      </div>

      <div className="mt-[15px] flex items-center gap-[12px]">
        <div className="relative flex-1 flex items-center">
          <input
            type="range"
            min={activeRange.min}
            max={activeRange.max}
            step={activeRange.step}
            value={getActiveValue()}
            onChange={handleSliderChange}
            onClick={(event) => event.stopPropagation()}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gradient-to-r from-[#2f7cff] via-[#2bd36f] to-[#ef5b3d] [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg"
          />
        </div>
        <input
          type="number"
          min={activeRange.min}
          max={activeRange.max}
          step={activeRange.step}
          value={getActiveValue()}
          onChange={handleInputChange}
          onClick={(event) => event.stopPropagation()}
          className="h-[38px] w-[102px] rounded-[7px] border border-[#1f252f] bg-black px-3 text-right text-[16px] font-normal text-white focus:border-[#2f62ff] focus:outline-none"
        />
      </div>

      <div className="mt-[10px] flex items-center justify-between">
        {getStatusBadge()}
        {getProviderLogo()}
      </div>
    </div>
  );
};
