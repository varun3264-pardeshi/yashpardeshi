import { ArrowUpRight, ExternalLink, Monitor, Play, Smartphone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { resolveAssetUrl, type UniverseProject } from '../../data/universeData';

function SlabVisual({ project }: { project: UniverseProject }) {
  if (project.visualKind === 'heatmap') {
    const cells = Array.from({ length: 48 }, (_, i) => {
      const shade = 0.14 + ((Math.sin(i * 1.7) + 1) * 0.5) * 0.72;
      return `rgba(239, 230, 207, ${shade.toFixed(2)})`;
    });
    return (
      <div>
        <div className="uv-slab-head">
          <span>TRIM MATRIX</span>
          <span>v3.5</span>
        </div>
        <div className="uv-heatmap-grid">
          {cells.map((bg, idx) => (
            <span key={idx} className="uv-heat-cell" style={{ background: bg }} />
          ))}
        </div>
        <div className="uv-slab-head" style={{ marginBottom: 0 }}>
          <span>{project.metricLabel}</span>
          <span>{project.metricValue}</span>
        </div>
      </div>
    );
  }

  if (project.visualKind === 'orbital-rings') {
    return (
      <div style={{ textAlign: 'center', padding: '12px 0' }}>
        <div className="uv-slab-head">
          <span>IR VISION</span>
          <span>LIVE</span>
        </div>
        <div
          style={{
            position: 'relative',
            width: 146,
            height: 146,
            margin: '10px auto 16px',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 8,
              borderRadius: '50%',
              border: '1px solid rgba(239, 230, 207, 0.35)',
              transform: 'rotate(24deg) scaleY(0.56)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 20,
              borderRadius: '50%',
              border: '1px solid rgba(239, 230, 207, 0.55)',
              transform: 'rotate(-26deg) scaleY(0.56)',
            }}
          />
          <div className="uv-gauge-ring" style={{ width: 64, height: 64 }}>
            <strong style={{ fontSize: 13 }}>{project.metricValue}</strong>
          </div>
        </div>
        <div className="uv-slab-head" style={{ marginBottom: 0 }}>
          <span>SCAN INDEX</span>
          <span>{project.metricLabel}</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="uv-slab-head">
        <span>SYSTEM SCAN</span>
        <span>● LIVE</span>
      </div>
      <div className="uv-scan-lines">
        <span className="uv-scan-bar" style={{ width: '92%' }} />
        <span className="uv-scan-bar" style={{ width: '74%' }} />
        <span className="uv-scan-bar" style={{ width: '84%' }} />
        <span className="uv-scan-bar" style={{ width: '58%' }} />
        <span className="uv-scan-bar" style={{ width: '88%' }} />
      </div>
      <div className="uv-gauge-ring">
        <div style={{ textAlign: 'center' }}>
          <strong>{project.metricValue}</strong>
          <div style={{ fontSize: 8, letterSpacing: '0.1em', opacity: 0.7 }}>{project.metricLabel}</div>
        </div>
      </div>
    </div>
  );
}

function ClinicalDomainPreview() {
  const [age, setAge] = useState(44);
  const [bmi, setBmi] = useState(25.6);
  const [systolicBp, setSystolicBp] = useState(126);
  const [cholesterol, setCholesterol] = useState(205);

  const { score, tier, tierClass, bmiBand, bpBand, cholBand } = useMemo(() => {
    const agePts = Math.max(0, (age - 22) * 0.42);
    const bmiPts = Math.max(0, (bmi - 22) * 1.65);
    const bpPts = Math.max(0, (systolicBp - 115) * 0.45);
    const cholPts = Math.max(0, (cholesterol - 175) * 0.22);
    const computed = Math.min(98, Math.max(6, Math.round(agePts + bmiPts + bpPts + cholPts)));
    const riskTier =
      computed >= 72
        ? { label: 'HIGH RISK', cls: 'tier-high' }
        : computed >= 48
          ? { label: 'ELEVATED RISK', cls: 'tier-elevated' }
          : computed >= 26
            ? { label: 'MODERATE RISK', cls: 'tier-moderate' }
            : { label: 'LOW RISK', cls: 'tier-low' };
    return {
      score: computed,
      tier: riskTier.label,
      tierClass: riskTier.cls,
      bmiBand: bmi >= 30 ? 'Obese' : bmi >= 25 ? 'Overweight' : 'Optimal',
      bpBand: systolicBp >= 140 ? 'Stage 2' : systolicBp >= 130 ? 'Stage 1' : systolicBp >= 120 ? 'Elevated' : 'Normal',
      cholBand: cholesterol >= 240 ? 'High' : cholesterol >= 200 ? 'Borderline' : 'Desirable',
    };
  }, [age, bmi, systolicBp, cholesterol]);

  return (
    <div className="uv-clinical-lab">
      <div className="uv-clinical-head">
        <div>
          <div className="uv-mono-kicker">PULSEPOINT · 4-BIOMARKER CLINICAL SCREENER</div>
          <h4 style={{ fontSize: 22, margin: '6px 0 0', color: '#F6F3EB' }}>
            Cohort Risk Score: {score} / 100
          </h4>
        </div>
        <span className={`uv-clinical-tier ${tierClass}`}>{tier}</span>
      </div>

      <div className="uv-clinical-meter" aria-label={`Composite clinical risk ${score} out of 100`}>
        <div className={`uv-clinical-meter-fill ${tierClass}`} style={{ width: `${score}%` }} />
      </div>

      <div className="uv-clinical-sliders">
        <label className="uv-clinical-slider">
          <span>Age: {age} yrs</span>
          <input
            type="range"
            aria-label="Age in years"
            min={20}
            max={80}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
          />
        </label>
        <label className="uv-clinical-slider">
          <span>BMI: {bmi.toFixed(1)} kg/m²</span>
          <input
            type="range"
            aria-label="Body Mass Index"
            min={18}
            max={40}
            step={0.2}
            value={bmi}
            onChange={(e) => setBmi(Number(e.target.value))}
          />
        </label>
        <label className="uv-clinical-slider">
          <span>Systolic BP: {systolicBp} mmHg</span>
          <input
            type="range"
            aria-label="Systolic Blood Pressure"
            min={95}
            max={185}
            value={systolicBp}
            onChange={(e) => setSystolicBp(Number(e.target.value))}
          />
        </label>
        <label className="uv-clinical-slider">
          <span>Total Cholesterol: {cholesterol} mg/dL</span>
          <input
            type="range"
            aria-label="Total Cholesterol"
            min={140}
            max={300}
            value={cholesterol}
            onChange={(e) => setCholesterol(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="uv-clinical-kpis">
        <div className="uv-tactical-kpi">
          <span>AGE COHORT</span>
          <strong>{age >= 60 ? 'Senior' : age >= 40 ? 'Mid-Adult' : 'Young Adult'}</strong>
        </div>
        <div className="uv-tactical-kpi">
          <span>BMI STATUS</span>
          <strong>{bmiBand}</strong>
        </div>
        <div className="uv-tactical-kpi">
          <span>BLOOD PRESSURE</span>
          <strong>{bpBand}</strong>
        </div>
        <div className="uv-tactical-kpi">
          <span>LIPID PROFILE</span>
          <strong>{cholBand}</strong>
        </div>
      </div>
    </div>
  );
}

type TacticalSeverity = 'HIGH' | 'MED' | 'LOW';
type OpticalMode = 'thermal' | 'night' | 'grid';

interface TacticalTarget {
  id: string;
  label: string;
  sector: string;
  x: number;
  y: number;
  w: number;
  h: number;
  confidence: number;
  severity: TacticalSeverity;
}

interface TacticalScenario {
  id: string;
  label: string;
  region: string;
  targets: TacticalTarget[];
}

const TACTICAL_SCENARIOS: TacticalScenario[] = [
  {
    id: 'border-eoir',
    label: 'Border Perimeter EO/IR',
    region: 'SECTOR NORTH-04 · ELEV 3,420M',
    targets: [
      { id: 't1', label: 'UAV-01', sector: 'N-14', x: 18, y: 20, w: 20, h: 22, confidence: 94, severity: 'HIGH' },
      { id: 't2', label: 'ARMOR-02', sector: 'W-08', x: 54, y: 42, w: 24, h: 24, confidence: 86, severity: 'HIGH' },
      { id: 't3', label: 'RELAY-07', sector: 'E-19', x: 70, y: 18, w: 18, h: 18, confidence: 74, severity: 'MED' },
      { id: 't4', label: 'PATROL-11', sector: 'S-03', x: 30, y: 66, w: 22, h: 18, confidence: 64, severity: 'LOW' },
    ],
  },
  {
    id: 'uav-swarm',
    label: 'UAV Swarm Thermal',
    region: 'AIRSPACE DELTA-09 · ALT 1,850M',
    targets: [
      { id: 'u1', label: 'SWARM-LEAD', sector: 'C-01', x: 40, y: 22, w: 22, h: 22, confidence: 96, severity: 'HIGH' },
      { id: 'u2', label: 'DRONE-04', sector: 'N-07', x: 14, y: 34, w: 18, h: 18, confidence: 88, severity: 'HIGH' },
      { id: 'u3', label: 'DRONE-09', sector: 'E-12', x: 68, y: 36, w: 18, h: 18, confidence: 79, severity: 'MED' },
      { id: 'u4', label: 'DECOY-02', sector: 'S-15', x: 46, y: 68, w: 16, h: 16, confidence: 62, severity: 'LOW' },
    ],
  },
  {
    id: 'maritime-sar',
    label: 'Maritime Convoy SAR',
    region: 'CORRIDOR WEST-12 · SEA STATE 3',
    targets: [
      { id: 'm1', label: 'VESSEL-X', sector: 'M-02', x: 26, y: 30, w: 26, h: 20, confidence: 92, severity: 'HIGH' },
      { id: 'm2', label: 'ESCORT-03', sector: 'M-05', x: 62, y: 24, w: 20, h: 18, confidence: 81, severity: 'MED' },
      { id: 'm3', label: 'SKIFF-06', sector: 'M-08', x: 14, y: 62, w: 18, h: 16, confidence: 72, severity: 'MED' },
      { id: 'm4', label: 'BUOY-14', sector: 'M-11', x: 68, y: 64, w: 16, h: 16, confidence: 63, severity: 'LOW' },
    ],
  },
];

const OPTICAL_MODES: Array<{ id: OpticalMode; label: string }> = [
  { id: 'thermal', label: 'Thermal IR' },
  { id: 'night', label: 'Night Vision' },
  { id: 'grid', label: 'Tactical Grid' },
];

function TacticalVisionPreview() {
  const [scenarioId, setScenarioId] = useState<string>(TACTICAL_SCENARIOS[0].id);
  const [opticalMode, setOpticalMode] = useState<OpticalMode>('thermal');
  const [threshold, setThreshold] = useState(70);

  const scenario = TACTICAL_SCENARIOS.find((s) => s.id === scenarioId) ?? TACTICAL_SCENARIOS[0];
  const filteredTargets = useMemo(
    () => scenario.targets.filter((target) => target.confidence >= threshold),
    [scenario, threshold]
  );

  const { threatIndex, alertStatus } = useMemo(() => {
    if (filteredTargets.length === 0) {
      return { threatIndex: 0, alertStatus: 'CLEAR' };
    }
    const avgConf = filteredTargets.reduce((sum, item) => sum + item.confidence, 0) / filteredTargets.length;
    const highCount = filteredTargets.filter((item) => item.severity === 'HIGH').length;
    const medCount = filteredTargets.filter((item) => item.severity === 'MED').length;
    const score = Math.min(98, Math.round(avgConf * 0.72 + highCount * 14 + medCount * 6));
    const status = highCount >= 2 ? 'CRITICAL' : highCount === 1 ? 'ELEVATED' : 'MONITORING';
    return { threatIndex: score, alertStatus: status };
  }, [filteredTargets]);

  return (
    <div className="uv-tactical-lab">
      <div className="uv-tactical-controls">
        <div className="uv-tactical-pill-group">
          {TACTICAL_SCENARIOS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={scenario.id === item.id ? 'uv-btn-gold' : 'uv-btn-ghost'}
              onClick={() => setScenarioId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="uv-tactical-pill-group">
          {OPTICAL_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={opticalMode === mode.id ? 'uv-btn-gold' : 'uv-btn-ghost'}
              onClick={() => setOpticalMode(mode.id)}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <label className="uv-tactical-slider">
          <span>Confidence Threshold: {threshold}%</span>
          <input
            type="range"
            min={45}
            max={95}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="uv-tactical-grid">
        <div className={`uv-tactical-viewport mode-${opticalMode}`}>
          <div className="uv-tactical-hud-bar">
            <span>{scenario.region}</span>
            <span>OPENCV + SALIENCY · LIVE</span>
          </div>

          <svg className="uv-tactical-radar-svg" viewBox="0 0 400 250" aria-hidden="true">
            <circle cx="200" cy="125" r="46" />
            <circle cx="200" cy="125" r="92" />
            <circle cx="200" cy="125" r="140" />
            <line x1="200" y1="8" x2="200" y2="242" />
            <line x1="20" y1="125" x2="380" y2="125" />
          </svg>

          {filteredTargets.map((target) => (
            <div
              key={target.id}
              className={`uv-tactical-box sev-${target.severity.toLowerCase()}`}
              style={{
                left: `${target.x}%`,
                top: `${target.y}%`,
                width: `${target.w}%`,
                height: `${target.h}%`,
              }}
            >
              <span className="uv-tactical-box-tag">
                {target.label} · {target.confidence}%
              </span>
            </div>
          ))}
        </div>

        <div className="uv-tactical-side">
          <div className="uv-tactical-metrics">
            <div className="uv-tactical-kpi">
              <span>ACTIVE DETECTIONS</span>
              <strong>{filteredTargets.length}</strong>
            </div>
            <div className="uv-tactical-kpi">
              <span>THREAT INDEX</span>
              <strong>{threatIndex} / 100</strong>
            </div>
            <div className="uv-tactical-kpi">
              <span>ALERT STATUS</span>
              <strong>{alertStatus}</strong>
            </div>
            <div className="uv-tactical-kpi">
              <span>PIPELINE LATENCY</span>
              <strong>18.4 ms</strong>
            </div>
          </div>

          <div className="uv-tactical-feed">
            <div className="uv-mono-kicker">TRACKED SIGNATURES</div>
            {filteredTargets.length === 0 ? (
              <div className="uv-tactical-empty">No targets above {threshold}% confidence threshold.</div>
            ) : (
              filteredTargets.map((target) => (
                <div key={target.id} className="uv-tactical-feed-row">
                  <span>
                    {target.label} ({target.sector})
                  </span>
                  <span className={`uv-tactical-sev sev-${target.severity.toLowerCase()}`}>
                    {target.severity} · {target.confidence}%
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectMonolithRow({
  project,
  onOpenPreview,
}: {
  project: UniverseProject;
  onOpenPreview: (proj: UniverseProject) => void;
}) {
  const isReverse = project.align === 'left';

  return (
    <motion.article
      className={`uv-project-row ${isReverse ? 'reverse' : ''}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <div className="uv-project-text">
        <div className="uv-mono-kicker">
          (02) SELECTED WORK · {project.indexLabel} · {project.eyebrow}
        </div>
        <h3>
          {project.titleRegular} <span className="uv-serif-italic">{project.titleItalic}</span>
        </h3>
        <p>{project.description}</p>

        <div className="uv-tags-row">
          {project.tags.map((tag) => (
            <span key={tag} className="uv-glass-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="uv-proj-actions">
          <button type="button" className="uv-btn-gold" onClick={() => onOpenPreview(project)}>
            <Play size={13} /> Live Preview <ArrowUpRight size={13} />
          </button>

          {project.liveUrl && (
            <a href={resolveAssetUrl(project.liveUrl)} target="_blank" rel="noreferrer" className="uv-btn-ghost">
              Open Live Site <ExternalLink size={12} />
            </a>
          )}

          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="uv-btn-ghost">
            GitHub <ExternalLink size={12} />
          </a>
        </div>
      </div>

      <div className="uv-monolith-col">
        <div
          className="uv-monolith-slab"
          onClick={() => onOpenPreview(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenPreview(project);
            }
          }}
        >
          <SlabVisual project={project} />
        </div>
      </div>
    </motion.article>
  );
}

export function UniversePreviewModal({
  project,
  onClose,
}: {
  project: UniverseProject | null;
  onClose: () => void;
}) {
  const [routeUrl, setRouteUrl] = useState('');
  const [mobileView, setMobileView] = useState(false);
  const [labViewMode, setLabViewMode] = useState<'lab' | 'streamlit'>('lab');

  useEffect(() => {
    setRouteUrl('');
    setLabViewMode('lab');
    setMobileView(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRouteUrl('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const activeUrl = routeUrl || (project?.previewUrl ? resolveAssetUrl(project.previewUrl) : '');
  const isHybridLab = project?.previewKind === 'vision-lab' && Boolean(project.previewUrl);
  const showingIframe = project?.previewKind === 'iframe' || (isHybridLab && labViewMode === 'streamlit');
  const fullScreenUrl = showingIframe ? activeUrl : project?.liveUrl ? resolveAssetUrl(project.liveUrl) : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="uv-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            setRouteUrl('');
            onClose();
          }}
        >
          <motion.div
            className="uv-modal-card"
            role="dialog"
            aria-modal="true"
            aria-label={`Live preview: ${project.titleRegular} ${project.titleItalic}`}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <div className="uv-mono-kicker">{project.eyebrow} · LIVE PREVIEW</div>
                <h3 style={{ margin: '4px 0 0', fontSize: 20 }}>
                  {project.titleRegular} <span className="uv-serif-italic">{project.titleItalic}</span>
                </h3>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                {showingIframe && (
                  <button
                    type="button"
                    className="uv-btn-ghost"
                    onClick={() => setMobileView((v) => !v)}
                  >
                    {mobileView ? <Monitor size={13} /> : <Smartphone size={13} />}
                    {mobileView ? 'Desktop' : 'Mobile'}
                  </button>
                )}
                {fullScreenUrl && (
                  <a href={fullScreenUrl} target="_blank" rel="noreferrer" className="uv-btn-gold">
                    Full Screen <ExternalLink size={12} />
                  </a>
                )}
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="uv-btn-ghost">
                  GitHub <ExternalLink size={12} />
                </a>
                <button
                  type="button"
                  className="uv-btn-ghost"
                  aria-label="Close live preview"
                  title="Close (Esc)"
                  onClick={() => {
                    setRouteUrl('');
                    onClose();
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {isHybridLab && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button
                  type="button"
                  className={labViewMode === 'lab' ? 'uv-btn-gold' : 'uv-btn-ghost'}
                  onClick={() => setLabViewMode('lab')}
                >
                  Interactive Threat Lab (Always Online)
                </button>
                <button
                  type="button"
                  className={labViewMode === 'streamlit' ? 'uv-btn-gold' : 'uv-btn-ghost'}
                  onClick={() => setLabViewMode('streamlit')}
                >
                  Live Streamlit Cloud
                </button>
              </div>
            )}

            {project.quickRoutes && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {project.quickRoutes.map((r) => {
                  const targetUrl = resolveAssetUrl(r.url);
                  return (
                    <button
                      key={r.url}
                      type="button"
                      className={activeUrl === targetUrl ? 'uv-btn-gold' : 'uv-btn-ghost'}
                      onClick={() => setRouteUrl(targetUrl)}
                    >
                      {r.label}
                    </button>
                  );
                })}
              </div>
            )}

            {showingIframe && activeUrl ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
                {project.id === 'web-engine-studio' && (
                  <div className="uv-mobile-desktop-hint">
                    <span>Desktop 3D Studio viewport — open Full Screen or rotate phone for best editing view.</span>
                    <a href={activeUrl} target="_blank" rel="noreferrer" className="uv-btn-gold">
                      Open Full Screen <ExternalLink size={12} />
                    </a>
                  </div>
                )}
                {isHybridLab && (
                  <div className="uv-tactical-notice">
                    <span>
                      Streamlit Free Tier sleeps after inactivity. Click wake inside the frame or open directly in a new tab.
                    </span>
                    {project.liveUrl && (
                      <a href={resolveAssetUrl(project.liveUrl)} target="_blank" rel="noreferrer" className="uv-btn-ghost">
                        Wake / Open Live Streamlit <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                  <iframe
                    key={activeUrl}
                    src={activeUrl}
                    title={`${project.titleRegular} Live Preview`}
                    className="uv-iframe"
                    style={mobileView ? { width: 390, maxWidth: '100%' } : undefined}
                  />
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                {project.previewKind === 'clinical-risk' ? <ClinicalDomainPreview /> : <TacticalVisionPreview />}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
