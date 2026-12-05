import { ArrowUpRight, ExternalLink, Monitor, Play, Smartphone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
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
  const [age, setAge] = useState(42);
  const [bmi, setBmi] = useState(25.4);
  const score = useMemo(() => Math.min(96, Math.max(8, Math.round((age - 20) * 0.48 + Math.max(0, bmi - 21) * 2.1))), [age, bmi]);

  return (
    <div style={{ padding: 24, borderRadius: 12, border: '1px solid rgba(239,230,207,0.2)', background: '#14151D' }}>
      <div className="uv-mono-kicker">CLINICAL BIOMARKER SCREENER</div>
      <h4 style={{ fontSize: 22, margin: '8px 0 12px', color: '#F6F3EB' }}>Cohort Risk Score: {score} / 100</h4>
      <div style={{ display: 'grid', gap: 14, maxWidth: 420 }}>
        <label style={{ fontSize: 12, color: '#EFE6CF' }}>
          Age: {age} yrs
          <input type="range" min={20} max={80} value={age} onChange={(e) => setAge(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ fontSize: 12, color: '#EFE6CF' }}>
          BMI: {bmi.toFixed(1)}
          <input type="range" min={18} max={38} step={0.2} value={bmi} onChange={(e) => setBmi(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>
    </div>
  );
}

function TacticalVisionPreview() {
  const [threshold, setThreshold] = useState(72);
  return (
    <div style={{ padding: 24, borderRadius: 12, border: '1px solid rgba(239,230,207,0.2)', background: '#14151D' }}>
      <div className="uv-mono-kicker">BSERC COMPUTER VISION PIPELINE</div>
      <h4 style={{ fontSize: 22, margin: '8px 0 12px', color: '#F6F3EB' }}>Anomaly Confidence Threshold: {threshold}%</h4>
      <input type="range" min={40} max={95} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} style={{ width: '100%', maxWidth: 420 }} />
      <p style={{ color: 'rgba(246,243,235,0.7)', fontSize: 13 }}>
        Automated frame saliency filtering &amp; threat classification module built in Python + OpenCV.
      </p>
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

  const activeUrl = routeUrl || (project?.previewUrl ? resolveAssetUrl(project.previewUrl) : '');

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
                {project.previewKind === 'iframe' && (
                  <>
                    <button
                      type="button"
                      className="uv-btn-ghost"
                      onClick={() => setMobileView((v) => !v)}
                    >
                      {mobileView ? <Monitor size={13} /> : <Smartphone size={13} />}
                      {mobileView ? 'Desktop' : 'Mobile'}
                    </button>
                    {activeUrl && (
                      <a href={activeUrl} target="_blank" rel="noreferrer" className="uv-btn-gold">
                        Full Screen <ExternalLink size={12} />
                      </a>
                    )}
                  </>
                )}
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="uv-btn-ghost">
                  GitHub <ExternalLink size={12} />
                </a>
                <button
                  type="button"
                  className="uv-btn-ghost"
                  aria-label="Close live preview"
                  onClick={() => {
                    setRouteUrl('');
                    onClose();
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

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

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              {project.previewKind === 'iframe' && activeUrl ? (
                <iframe
                  key={activeUrl}
                  src={activeUrl}
                  title={`${project.titleRegular} Live Preview`}
                  className="uv-iframe"
                  style={mobileView ? { width: 390, maxWidth: '100%' } : undefined}
                />
              ) : project.previewKind === 'clinical-risk' ? (
                <ClinicalDomainPreview />
              ) : (
                <TacticalVisionPreview />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
