import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { useAppsQuery } from '../services/queries';
import { 
  Menu, 
  X, 
  Moon, 
  Sun,
  Share2,
  AlertTriangle,
  ChevronUp,
  MoreHorizontal,
  Lightbulb,
  GitBranch,
  Database,
  Layers3,
  Leaf,
  Box,
  LayoutGrid,
  Network
} from 'lucide-react';
import { setSimulateError, getSimulateError } from '../services/api';

interface LayoutProps {
  children: React.ReactNode;
  rightSidebar: React.ReactNode;
  onFitView?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  rightSidebar, 
  onFitView
}) => {
  const selectedAppId = useAppStore((state) => state.selectedAppId);
  const isMobilePanelOpen = useAppStore((state) => state.isMobilePanelOpen);
  const setMobilePanelOpen = useAppStore((state) => state.setMobilePanelOpen);
  const { data: apps } = useAppsQuery();
  const selectedApp = apps?.find((a) => a.id === selectedAppId);
  const [isErrorSimulated, setIsErrorSimulated] = React.useState(getSimulateError());

  const toggleErrorSimulation = () => {
    const nextValue = !isErrorSimulated;
    setSimulateError(nextValue);
    setIsErrorSimulated(nextValue);
  };

  const railItems = [
    { icon: GitBranch, className: 'text-white bg-[#0d1528]' },
    { icon: Database, className: 'text-[#7cc3ff]' },
    { icon: Layers3, className: 'text-[#ff3f37]' },
    { icon: Leaf, className: 'text-[#65b84a]' },
    { icon: Box, className: 'text-[#d5dce8]' },
    { icon: LayoutGrid, className: 'text-[#ffc31b]' },
    { icon: Network, className: 'text-[#15d09f]' },
  ];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#111315] text-zinc-100 font-sans">
      <header className="absolute left-[34px] top-[18px] z-50 flex h-[50px] w-[470px] max-w-[calc(100vw-110px)] items-center justify-between rounded-[7px] border border-[#343740] bg-[#111214]/95 px-[5px] shadow-[0_10px_32px_rgba(0,0,0,0.28)] backdrop-blur">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[2px] bg-white p-[3px]">
            <div className="flex h-full w-full items-center justify-center overflow-hidden bg-[#151515]">
              <svg viewBox="0 0 32 32" className="h-[31px] w-[31px]" aria-hidden="true">
                <path d="M4 27C5.7 14.3 15 5.6 28 4.1V9.7C19.1 10.8 11.4 17.2 10.1 27H4Z" fill="white" />
                <path d="M10.1 27C11.4 17.2 19.1 10.8 28 9.7V27H10.1Z" fill="#151515" />
              </svg>
            </div>
          </div>

          <div className="flex h-[40px] w-[42px] shrink-0 items-center justify-center rounded-[7px] bg-[#5d5af6] text-white shadow-[0_8px_22px_rgba(93,90,246,0.22)]">
            <Lightbulb className="h-5 w-5" />
          </div>

          <span className="truncate text-[14px] font-semibold text-white">
              {selectedApp?.name || selectedAppId}
          </span>
        </div>

        <div className="flex items-center gap-3 px-2">
          {onFitView && (
            <button
              onClick={onFitView}
              className="rounded-md p-1 text-white transition hover:bg-white/10"
              title="Fit View"
            >
              <ChevronUp className="h-5 w-5" />
            </button>
          )}
          <button
            className="rounded-md p-1 text-white transition hover:bg-white/10"
            title="More options"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div className="absolute right-[38px] top-[18px] z-50 hidden h-[50px] items-center gap-2 rounded-[7px] border border-[#343740] bg-[#151617]/95 p-[4px] shadow-[0_10px_32px_rgba(0,0,0,0.28)] backdrop-blur sm:flex">
        <button className="flex h-[40px] w-[40px] items-center justify-center rounded-[6px] bg-[#202020] text-white transition hover:bg-[#2a2a2a]" title="Share">
          <Share2 className="h-[18px] w-[18px]" />
        </button>
        <button className="flex h-[40px] w-[40px] items-center justify-center rounded-[6px] bg-[#3d3f41] text-white shadow-inner" title="Dark mode">
          <Moon className="h-[18px] w-[18px]" />
        </button>
        <button
          onClick={toggleErrorSimulation}
          className={`flex h-[40px] w-[40px] items-center justify-center rounded-[6px] transition hover:bg-[#202020] ${
            isErrorSimulated ? 'text-rose-400' : 'text-[#575a60] hover:text-zinc-300'
          }`}
          title="Toggle API Error Simulation"
        >
          {isErrorSimulated ? <AlertTriangle className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
        </button>
        <div className="ml-1 flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#5d96ff] bg-[radial-gradient(circle_at_35%_25%,#ff8bd6_0_18%,#6d6cff_42%,#141625_75%)] text-[11px] font-black text-white shadow-[0_0_0_2px_rgba(255,255,255,0.18)_inset]">
          SG
        </div>
      </div>

      <button
        onClick={() => setMobilePanelOpen(!isMobilePanelOpen)}
        className="absolute right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-lg border border-[#343740] bg-black/80 text-zinc-200 shadow-lg sm:hidden"
      >
        {isMobilePanelOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <aside className="absolute left-[10px] top-[370px] z-40 hidden w-[54px] flex-col items-center gap-[14px] rounded-[11px] bg-black px-0 py-[14px] shadow-[0_18px_42px_rgba(0,0,0,0.38)] sm:flex">
        {railItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={`${item.className}-${index}`}
              className={`flex h-[38px] w-[38px] items-center justify-center rounded-[9px] transition hover:bg-white/10 ${item.className}`}
            >
              <Icon className="h-[27px] w-[27px]" />
            </button>
          );
        })}
      </aside>

      <main className="absolute inset-0 bg-[#111315]">
        {children}
      </main>

      <aside className="absolute left-[101px] top-[76px] z-40 hidden w-[402px] max-w-[calc(100vw-130px)] lg:block">
        {rightSidebar}
      </aside>

      {isMobilePanelOpen && (
        <div className="absolute inset-0 z-40 flex bg-black/60 lg:hidden">
          <div className="flex-1" onClick={() => setMobilePanelOpen(false)}></div>
          <div className="h-full w-80 overflow-y-auto border-l border-zinc-800 bg-black p-4 shadow-2xl">
            {rightSidebar}
          </div>
        </div>
      )}
    </div>
  );
};
