import { Printer } from 'lucide-react';
import type { AppTab } from '../types';

interface TopBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onExportPdf: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'monitor', label: 'Live Monitor' },
  { id: 'simulator', label: 'AI Simulator' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'concept-note', label: 'Concept Note' },
];

export function TopBar({ activeTab, onSelectTab, onExportPdf }: TopBarProps) {
  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-blue-200/80">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('monitor')}
          className="text-[16px] font-bold tracking-tight text-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer"
        >
          WT02 · DrainGuard
        </button>

        {/* Zone 2: 4 Concise Single-Line Navigation Links */}
        <nav
          className="flex items-center gap-4 md:gap-7 overflow-x-auto h-full"
          aria-label="Primary application views"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`h-full inline-flex items-center text-[13.5px] font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#1E3A8A] text-[#1E3A8A] font-semibold'
                    : 'border-transparent text-slate-600 hover:text-[#1E3A8A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onExportPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-white bg-[#1E3A8A] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Export A4 PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
