import React from 'react';
import { useAppsQuery } from '../services/queries';
import { useAppStore } from '../store/useAppStore';
import { 
  Search, 
  Plus, 
  Lightbulb, 
  Settings, 
  Rocket, 
  Clipboard, 
  Puzzle, 
  ChevronRight,
  Loader2,
  AlertCircle
} from 'lucide-react';

interface AppSelectorProps {
  onAddNode?: () => void;
}

export const AppSelector: React.FC<AppSelectorProps> = ({ onAddNode }) => {
  const { data: apps, isLoading, isError, error } = useAppsQuery();
  const selectedAppId = useAppStore((state) => state.selectedAppId);
  const setSelectedAppId = useAppStore((state) => state.setSelectedAppId);
  const [search, setSearch] = React.useState('');

  const getIcon = (iconName: string, active: boolean) => {
    const cls = `w-5 h-5 ${active ? 'text-white' : 'text-white'}`;
    switch (iconName) {
      case 'bulb': return <Lightbulb className={cls} />;
      case 'cog': return <Settings className={cls} />;
      case 'rocket': return <Rocket className={cls} />;
      case 'clipboard': return <Clipboard className={cls} />;
      case 'puzzle': return <Puzzle className={cls} />;
      default: return <Lightbulb className={cls} />;
    }
  };

  const filteredApps = React.useMemo(() => {
    if (!apps) return [];
    return apps.filter((app) => 
      app.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [apps, search]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8 text-zinc-500 gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
        <span className="text-xs font-semibold uppercase tracking-wider">Loading Apps...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 bg-rose-950/20 border border-rose-900 rounded-lg flex items-start gap-2 text-rose-400 text-xs">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Error Loading Apps</p>
          <p className="text-zinc-500 mt-1">{(error as Error).message}</p>
        </div>
      </div>
    );
  }

  const getIconBackground = (iconName: string) => {
    switch (iconName) {
      case 'bulb': return 'bg-[#635cff]';
      case 'cog': return 'bg-[#8b55f4]';
      case 'rocket': return 'bg-[#ff3f4d]';
      case 'clipboard': return 'bg-[#d63cf2]';
      case 'puzzle': return 'bg-[#8959f2]';
      default: return 'bg-[#635cff]';
    }
  };

  return (
    <div className="flex h-[404px] flex-col rounded-[13px] border border-white/[0.03] bg-black px-[25px] py-[24px] shadow-[0_18px_42px_rgba(0,0,0,0.42)]">
      <div className="flex items-center justify-between">
        <h2 className="text-[21px] font-bold tracking-[-0.02em] text-white">Application</h2>
      </div>

      <div className="mt-[25px] flex items-center gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-[40px] w-full rounded-[7px] border border-transparent bg-[#242424] pl-3 pr-10 text-[16px] text-zinc-100 placeholder:text-[#747474] focus:border-[#3a3a3a] focus:outline-none"
          />
          <Search className="absolute right-3 top-1/2 h-[20px] w-[20px] -translate-y-1/2 text-[#747474]" />
        </div>
        <button
          onClick={onAddNode}
          className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[7px] bg-[#2f62ff] text-white shadow-[0_8px_22px_rgba(47,98,255,0.24)] transition hover:bg-[#3a6cff]"
          title="Add a new custom node"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div className="custom-scrollbar mt-[10px] flex-1 space-y-[2px] overflow-y-auto pr-[10px]">
        {filteredApps.map((app) => {
          const isActive = app.id === selectedAppId;
          return (
            <button
              key={app.id}
              onClick={() => setSelectedAppId(app.id)}
              className={`flex w-full items-center justify-between rounded-[9px] py-[3px] text-left transition ${
                isActive
                  ? 'text-white'
                  : 'text-white hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[7px] ${getIconBackground(app.icon)}`}>
                  {getIcon(app.icon, isActive)}
                </div>
                <span className="truncate text-[16px] font-semibold tracking-[-0.01em]">{app.name}</span>
              </div>
              <ChevronRight className="mr-1 h-5 w-5 shrink-0 text-white" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
