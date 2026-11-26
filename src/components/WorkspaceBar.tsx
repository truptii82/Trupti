import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import type { SubmissionMeta } from '../types';

interface WorkspaceBarProps {
  meta: SubmissionMeta;
  onChangeMeta: (next: SubmissionMeta) => void;
  onResetMeta: () => void;
  isEditingMeta: boolean;
  onToggleEditMeta: () => void;
  zoom: number;
  onChangeZoom: (next: number) => void;
}

export function WorkspaceBar({
  meta,
  onChangeMeta,
  onResetMeta,
  isEditingMeta,
  onToggleEditMeta,
  zoom,
  onChangeZoom,
}: WorkspaceBarProps) {
  return (
    <div className="no-print max-w-7xl mx-auto px-4 md:px-6 pt-5 pb-2">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-blue-200/80 rounded-lg px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-slate-600">
          <span className="font-semibold text-[#1E3A8A]">A4 Concept Note</span>
          <span aria-hidden="true" className="text-blue-300">·</span>
          <span className="tabular-nums">3 Pages (210 × 297 mm)</span>
          <span aria-hidden="true" className="text-blue-300">·</span>
          <span>First-Year Engineering Submission Format</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Segmented Zoom Control */}
          <div
            className="hidden sm:flex items-center gap-1 p-1 bg-[#EFF6FF] rounded-md"
            role="group"
            aria-label="Document zoom level"
          >
            {[0.85, 1, 1.1].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onChangeZoom(level)}
                className={`px-2.5 py-1 text-[12px] font-medium font-mono tabular-nums rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  zoom === level
                    ? 'bg-white text-[#1E3A8A] shadow-xs'
                    : 'text-slate-600 hover:text-[#1E3A8A]'
                }`}
              >
                {Math.round(level * 100)}%
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleEditMeta}
            aria-expanded={isEditingMeta}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isEditingMeta
                ? 'bg-[#EFF6FF] border-blue-300 text-[#1E3A8A]'
                : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:text-[#1E3A8A]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isEditingMeta ? 'Close Details' : 'Edit Submission Info'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Submission Metadata Editor */}
      {isEditingMeta && (
        <div className="mt-2.5 bg-white border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13.5px] font-bold text-[#1E3A8A]">
              Customize Submission Header &amp; Sign-Off
            </h2>
            <button
              type="button"
              onClick={onResetMeta}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-600 hover:text-[#1E3A8A] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-[12.5px]">
            <label className="block">
              <span className="block text-[11.5px] font-medium text-slate-600 mb-1">
                Student / Team Name
              </span>
              <input
                type="text"
                value={meta.teamOrStudent}
                onChange={(e) =>
                  onChangeMeta({ ...meta, teamOrStudent: e.target.value })
                }
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-slate-900 focus:outline-none focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="block text-[11.5px] font-medium text-slate-600 mb-1">
                Roll No. / Team ID
              </span>
              <input
                type="text"
                value={meta.rollOrGroup}
                onChange={(e) =>
                  onChangeMeta({ ...meta, rollOrGroup: e.target.value })
                }
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-slate-900 font-mono focus:outline-none focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="block text-[11.5px] font-medium text-slate-600 mb-1">
                Department / Year
              </span>
              <input
                type="text"
                value={meta.department}
                onChange={(e) =>
                  onChangeMeta({ ...meta, department: e.target.value })
                }
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-slate-900 focus:outline-none focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="block text-[11.5px] font-medium text-slate-600 mb-1">
                Institution Name
              </span>
              <input
                type="text"
                value={meta.institution}
                onChange={(e) =>
                  onChangeMeta({ ...meta, institution: e.target.value })
                }
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-slate-900 focus:outline-none focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="block text-[11.5px] font-medium text-slate-600 mb-1">
                Faculty Guide Name
              </span>
              <input
                type="text"
                value={meta.guideName}
                onChange={(e) =>
                  onChangeMeta({ ...meta, guideName: e.target.value })
                }
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-slate-900 focus:outline-none focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="block text-[11.5px] font-medium text-slate-600 mb-1">
                Submission Date
              </span>
              <input
                type="text"
                value={meta.submissionDate}
                onChange={(e) =>
                  onChangeMeta({ ...meta, submissionDate: e.target.value })
                }
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-slate-900 focus:outline-none focus:border-blue-600"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
