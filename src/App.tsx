import { useEffect, useState } from 'react';
import { TopBar } from './components/TopBar';
import { WorkspaceBar } from './components/WorkspaceBar';
import { PageOne } from './components/pages/PageOne';
import { PageThree } from './components/pages/PageThree';
import { PageTwo } from './components/pages/PageTwo';
import { AiSimulatorView } from './components/views/AiSimulatorView';
import { ArchitectureView } from './components/views/ArchitectureView';
import { LiveMonitorView } from './components/views/LiveMonitorView';
import { getInitialNodes, predictFloodRisk } from './data/drainNodes';
import type {
  AppTab,
  DispatchLogEntry,
  DrainNode,
  ScenarioPreset,
  SubmissionMeta,
} from './types';

const DEFAULT_META: SubmissionMeta = {
  teamOrStudent: 'Team WT02 – First-Year Engineering',
  rollOrGroup: 'FE-WT02-2026',
  department: 'First-Year Engineering (B.E. / B.Tech)',
  institution: 'Submission for IIT Bombay (IIT Mumbai)',
  guideName: 'Project Coordinator / Faculty Mentor',
  submissionDate: 'November 2026',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('monitor');
  const [scenario, setScenario] = useState<ScenarioPreset>('localized-clog');
  const [nodes, setNodes] = useState<DrainNode[]>(() =>
    getInitialNodes('localized-clog')
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ND-01');
  const [isLiveStreaming, setIsLiveStreaming] = useState<boolean>(true);
  const [dispatchLog, setDispatchLog] = useState<DispatchLogEntry[]>([
    {
      id: 'init-1',
      nodeId: 'ND-06',
      location: 'Kurla LBS Marg',
      timestamp: '03:32',
      riskLevel: 'HIGH',
      blockagePct: 86,
      status: 'Crew Dispatched',
      note: 'Automated high-risk alert sent to Ward L sanitation team.',
    },
  ]);

  // Concept Note editable metadata & zoom
  const [meta, setMeta] = useState<SubmissionMeta>(DEFAULT_META);
  const [isEditingMeta, setIsEditingMeta] = useState(false);
  const [zoom, setZoom] = useState(1);

  // Subtle realistic sensor telemetry stream
  useEffect(() => {
    if (!isLiveStreaming) return;
    const timer = window.setInterval(() => {
      setNodes((prev) =>
        prev.map((node, idx) => {
          // Small deterministic-feeling natural micro-variations
          const deltaDist = ((idx % 3) - 1) * (Math.random() > 0.5 ? 1 : -1);
          const deltaFlow = (Math.random() - 0.5) * 0.4;
          const deltaRain = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;

          const nextDist = Math.max(
            18,
            Math.min(node.manholeDepthCm - 8, node.ultrasonicDistCm + deltaDist)
          );
          const nextFlow = Number(
            Math.max(0.5, Math.min(30, node.flowRateLpm + deltaFlow)).toFixed(1)
          );
          const nextRain = Math.max(
            0,
            Math.min(95, node.rainfallMmHr + deltaRain)
          );

          return {
            ...node,
            ultrasonicDistCm: nextDist,
            flowRateLpm: nextFlow,
            rainfallMmHr: nextRain,
          };
        })
      );
    }, 2500);

    return () => window.clearInterval(timer);
  }, [isLiveStreaming]);

  const handleChangeScenario = (preset: ScenarioPreset) => {
    setScenario(preset);
    setNodes(getInitialNodes(preset));
  };

  const formatNowTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const handleDispatchCrew = (nodeId: string) => {
    const target = nodes.find((n) => n.id === nodeId);
    if (!target) return;
    const pred = predictFloodRisk(
      target.ultrasonicDistCm,
      target.manholeDepthCm,
      target.flowRateLpm,
      target.rainfallMmHr
    );

    setNodes((prev) =>
      prev.map((n) => (n.id === nodeId ? { ...n, crewDispatched: true } : n))
    );

    setDispatchLog((prev) => [
      {
        id: `${nodeId}-${Date.now()}`,
        nodeId: target.id,
        location: target.name,
        timestamp: formatNowTime(),
        riskLevel: pred.riskLevel,
        blockagePct: pred.blockageProbabilityPct,
        status: 'Crew Dispatched',
        note: `Dispatched cleaning team to ${target.ward} (${pred.blockageProbabilityPct}% blockage confidence).`,
      },
      ...prev,
    ]);
  };

  const handleClearDrain = (nodeId: string) => {
    const target = nodes.find((n) => n.id === nodeId);
    if (!target) return;

    setNodes((prev) =>
      prev.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              ultrasonicDistCm: Math.round(n.manholeDepthCm * 0.68),
              flowRateLpm: Number(
                Math.max(12, 8 + n.rainfallMmHr * 0.32).toFixed(1)
              ),
              crewDispatched: false,
            }
          : n
      )
    );

    setDispatchLog((prev) => [
      {
        id: `clear-${nodeId}-${Date.now()}`,
        nodeId: target.id,
        location: target.name,
        timestamp: formatNowTime(),
        riskLevel: 'LOW',
        blockagePct: 12,
        status: 'Drain Cleared',
        note: `Obstruction removed at ${target.name}; pipe flow restored to normal storm baseline.`,
      },
      ...prev,
    ]);
  };

  const handleExportPdf = () => {
    if (activeTab !== 'concept-note') {
      setActiveTab('concept-note');
      window.setTimeout(() => {
        window.print();
      }, 150);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF3FA] text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onExportPdf={handleExportPdf}
      />

      {activeTab === 'monitor' && (
        <main>
          <LiveMonitorView
            nodes={nodes}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
            scenario={scenario}
            onChangeScenario={handleChangeScenario}
            isLiveStreaming={isLiveStreaming}
            onToggleLiveStream={() => setIsLiveStreaming((p) => !p)}
            onDispatchCrew={handleDispatchCrew}
            onClearDrain={handleClearDrain}
            dispatchLog={dispatchLog}
          />
        </main>
      )}

      {activeTab === 'simulator' && (
        <main>
          <AiSimulatorView />
        </main>
      )}

      {activeTab === 'architecture' && (
        <main>
          <ArchitectureView />
        </main>
      )}

      {activeTab === 'concept-note' && (
        <>
          <WorkspaceBar
            meta={meta}
            onChangeMeta={setMeta}
            onResetMeta={() => setMeta(DEFAULT_META)}
            isEditingMeta={isEditingMeta}
            onToggleEditMeta={() => setIsEditingMeta((prev) => !prev)}
            zoom={zoom}
            onChangeZoom={setZoom}
          />

          <main className="print-wrapper py-6 px-3 sm:px-6 flex flex-col items-center gap-7">
            <div
              className="print-wrapper flex flex-col items-center gap-7 origin-top transition-transform duration-150"
              style={
                zoom !== 1
                  ? {
                      transform: `scale(${zoom})`,
                      marginBottom: zoom > 1 ? '140px' : '-180px',
                    }
                  : undefined
              }
            >
              <PageOne meta={meta} />
              <PageTwo />
              <PageThree meta={meta} />
            </div>
          </main>
        </>
      )}
    </div>
  );
}
