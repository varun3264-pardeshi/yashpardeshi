import { Award, Check, Copy, Download, ExternalLink, Github, Linkedin, Mail, MapPin, Maximize2, RotateCw, Search, Send, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ABOUT_PROFILE,
  EXPERIENCE_ROLES,
  JOURNEY_MILESTONES,
  NUMBER_BARS,
  PROFILE,
  resolveAssetUrl,
  TOOLKIT_CATEGORIES,
  UNIVERSE_CREDENTIALS,
  UNIVERSE_PROJECTS,
  type CredFilterTab,
  type UniverseCredential,
  type UniverseProject,
} from '../../data/universeData';
import { ProjectMonolithRow, UniversePreviewModal } from './ProjectMonolithCard';

async function copySafe(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

const CRED_TABS: Array<{ id: CredFilterTab; label: string }> = [
  { id: 'all', label: `All (${UNIVERSE_CREDENTIALS.length})` },
  { id: 'internships-hackathons', label: 'BSERC & Hackathons' },
  { id: 'ai-ml', label: 'Microsoft · Google · Anthropic' },
  { id: 'industry', label: 'Industry & Community' },
];

export function UniverseSections({
  introPhase,
  replayKey = 0,
}: {
  introPhase: 'portfolio' | 'name';
  replayKey?: number;
}) {
  const [activeSkillId, setActiveSkillId] = useState(TOOLKIT_CATEGORIES[0].id);
  const [previewProject, setPreviewProject] = useState<UniverseProject | null>(null);
  const [selectedCred, setSelectedCred] = useState<UniverseCredential | null>(null);
  const [flippedCredIds, setFlippedCredIds] = useState<Record<string, boolean>>({});
  const [credTab, setCredTab] = useState<CredFilterTab>('all');
  const [credQuery, setCredQuery] = useState('');

  const toggleCredFlip = (id: string) => {
    setFlippedCredIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [formState, setFormState] = useState<'idle' | 'sending' | 'ok' | 'fallback' | 'err'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!selectedCred) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCred(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCred]);

  const activeCategory = TOOLKIT_CATEGORIES.find((c) => c.id === activeSkillId) ?? TOOLKIT_CATEGORIES[0];

  const visibleCredentials = useMemo(() => {
    const q = credQuery.trim().toLowerCase();
    return UNIVERSE_CREDENTIALS.filter((c) => {
      if (credTab !== 'all' && c.category !== credTab) return false;
      if (!q) return true;
      return `${c.issuer} ${c.title} ${c.credentialId ?? ''} ${c.citationSummary}`.toLowerCase().includes(q);
    });
  }, [credTab, credQuery]);

  const handleCopyEmail = async () => {
    if (await copySafe(PROFILE.email)) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const recruiterSubject = 'Opportunity for Yash Pardeshi — Internship / SWE / AI Role';
  const recruiterBody =
    'Hi Yash,\n\nI came across your portfolio and would like to connect regarding an opportunity.\n\nRole:\nCompany:\n\nRegards,\n';
  const buildMailLinks = (subject: string, body: string) => ({
    mailto: `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(PROFILE.email)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  });
  const recruiterLinks = buildMailLinks(recruiterSubject, recruiterBody);
  const [formLinks, setFormLinks] = useState<ReturnType<typeof buildMailLinks> | null>(null);

  const handleContact = async (e: FormEvent) => {
    e.preventDefault();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!name.trim() || !isValidEmail || msg.trim().length < 5) {
      setFormState('err');
      return;
    }
    const senderName = name.trim();
    const senderEmail = email.trim();
    const senderMsg = msg.trim();
    const subject = `Portfolio Inquiry from ${senderName}`;
    const body = `${senderMsg}\n\n— ${senderName}\nReply to: ${senderEmail}`;
    const links = buildMailLinks(subject, body);
    setFormLinks(links);
    setFormState('sending');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          message: senderMsg,
          _subject: subject,
          _replyto: senderEmail,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data && (data.success === 'true' || data.success === true)) {
        setFormState('ok');
        setName('');
        setEmail('');
        setMsg('');
        return;
      }
      setFormState('fallback');
    } catch {
      setFormState('fallback');
    }
  };

  return (
    <main id="main-content" className="uv-content">
      {/* CHAPTER 00 — SMOKE RELEASE -> PORTFOLIO -> YASH PARDESHI HERO REVEAL */}
      <section id="hero" className="uv-hero-stage" data-phase={introPhase}>
        <h1 className="uv-sr-only">Yash Pardeshi — Full-Stack &amp; AI/ML Developer Portfolio</h1>
        <div className="uv-container">
          <div className="uv-hero-portrait-wrap" data-replay={replayKey}>
            <picture className="uv-hero-portrait-picture">
              <source srcSet={resolveAssetUrl('/assets/yash-portrait-cosmic.webp')} type="image/webp" />
              <img
                src={resolveAssetUrl(PROFILE.portrait)}
                alt="Yash Pardeshi formal studio portrait"
                width={880}
                height={880}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="uv-hero-portrait-img"
              />
            </picture>
          </div>

          <div className="uv-hero-corners">
            <div className="uv-corner-block">
              <span className="uv-mono-kicker">{PROFILE.fullName}</span>
              <strong>{PROFILE.roleTitle}</strong>
            </div>

            <div className="uv-corner-block uv-corner-right">
              <span className="uv-mono-kicker">{PROFILE.cornerRightTop}</span>
              <strong>{PROFILE.cornerRightBottom}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 01 — HALO RING MANIFESTO */}
      <section id="enter" className="uv-chapter uv-enter-chapter">
        <div className="uv-container">
          <motion.div
            className="uv-enter-panel"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="uv-mono-kicker">(01) — ENTER</div>
            <p className="uv-manifesto-quote">
              I design and engineer <span className="uv-serif-italic">intelligent</span> products —
              scalable systems, calm interfaces, and AI that reads the{' '}
              <span className="uv-serif-italic">fine print.</span>
            </p>

            <div className="uv-enter-trio">
              <div className="uv-trio-item">
                <strong>80.2%</strong>
                <span>B.TECH CSE · MEDICAPS</span>
              </div>
              <div className="uv-trio-item">
                <strong>23+</strong>
                <span>LIVE APPS &amp; TOOLS</span>
              </div>
              <div className="uv-trio-item">
                <strong>3x</strong>
                <span>BSERC INTERNSHIPS</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHAPTER 01B — ABOUT ME */}
      <section id="about" className="uv-chapter uv-about-chapter">
        <div className="uv-container">
          <div className="uv-about-grid">
            <motion.div
              className="uv-about-story"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <span className="uv-mono-kicker">{ABOUT_PROFILE.eyebrow}</span>
              <h2 className="uv-serif-title" style={{ fontSize: 'clamp(2.1rem, 4.3vw, 3.4rem)' }}>
                {ABOUT_PROFILE.headlineRegular}{' '}
                <span className="uv-serif-italic">{ABOUT_PROFILE.headlineItalic}</span>
              </h2>

              <div className="uv-about-copy">
                {ABOUT_PROFILE.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="uv-about-pillars">
                {ABOUT_PROFILE.pillars.map((pillar) => (
                  <div key={pillar.title} className="uv-about-pillar">
                    <strong>{pillar.title}</strong>
                    <span>{pillar.detail}</span>
                  </div>
                ))}
              </div>

              <div className="uv-proj-actions" style={{ marginTop: 22 }}>
                <a href="#work" className="uv-btn-gold">
                  View Selected Work
                </a>
                <a
                  href={resolveAssetUrl(PROFILE.resumePdf)}
                  download="Yash_Pardeshi_Resume_Photo_2026.pdf"
                  className="uv-btn-ghost"
                >
                  <Download size={13} /> Resume (Photo)
                </a>
                <a
                  href={resolveAssetUrl(PROFILE.cvPdf)}
                  download="Yash_Pardeshi_CV_2026.pdf"
                  className="uv-btn-ghost"
                >
                  <Download size={13} /> Full CV
                </a>
              </div>
            </motion.div>

            <motion.aside
              className="uv-about-dossier"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="uv-slab-head" style={{ marginBottom: 16 }}>
                <span>CANDIDATE DOSSIER</span>
                <span>● VERIFIED</span>
              </div>

              <div className="uv-about-rows">
                {ABOUT_PROFILE.facts.map((fact) => (
                  <div key={fact.label} className="uv-about-row">
                    <span className="uv-mono-kicker" style={{ fontSize: 10 }}>
                      {fact.label}
                    </span>
                    <strong>{fact.value}</strong>
                  </div>
                ))}
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* CHAPTER 02 — SELECTED WORK WITH SPOTLIGHTS & LIVE GITHUB/STREAMLIT PREVIEWS */}
      <section id="work" className="uv-chapter uv-work-chapter">
        <div className="uv-container">
          <div style={{ marginBottom: 24 }}>
            <span className="uv-mono-kicker">(02) SELECTED WORK</span>
            <h2 className="uv-serif-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}>
              Engineered <span className="uv-serif-italic">Systems</span>
            </h2>
          </div>

          {UNIVERSE_PROJECTS.map((proj) => (
            <ProjectMonolithRow key={proj.id} project={proj} onOpenPreview={setPreviewProject} />
          ))}
        </div>
      </section>

      {/* CHAPTER 03 — THE TOOLKIT CONSTELLATION */}
      <section id="skills" className="uv-chapter">
        <div className="uv-container uv-toolkit-grid">
          <motion.div
            className="uv-toolkit-panel"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="uv-mono-kicker">(03) CAPABILITIES</span>
            <h2 className="uv-serif-title" style={{ fontSize: 'clamp(2.3rem, 4.6vw, 3.8rem)' }}>
              The <span className="uv-serif-italic">Toolkit</span>
            </h2>

            <div className="uv-toolkit-list">
              {TOOLKIT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`uv-toolkit-btn ${activeSkillId === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveSkillId(cat.id)}
                >
                  <span className="uv-mono-kicker">{cat.index}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <div className="uv-toolkit-cluster-card">
            <div className="uv-toolkit-cluster-head">
              <span className="uv-mono-kicker">CONSTELLATION CLUSTER · {activeCategory.label}</span>
            </div>
            <div className="uv-toolkit-node-pills">
              {activeCategory.items.map((item) => (
                <span key={item} className="uv-star-chip">
                  ★ {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 04 — BY THE NUMBERS 3D BAR CHART HUD */}
      <section id="numbers" className="uv-chapter uv-numbers-chapter">
        <div className="uv-container">
          <div>
            <span className="uv-mono-kicker">(04) METRICS</span>
            <h2 className="uv-serif-title" style={{ fontSize: 'clamp(2.3rem, 4.6vw, 3.8rem)' }}>
              By the <span className="uv-serif-italic">Numbers</span>
            </h2>
          </div>

          <div className="uv-numbers-bars-hud">
            {NUMBER_BARS.map((bar, idx) => (
              <motion.div
                key={bar.id}
                className="uv-bar-hud-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <strong>{bar.value}</strong>
                <span>{bar.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="uv-hero-corners">
            <div className="uv-corner-block">
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>
                BSERC <span className="uv-serif-italic">Top Cohort</span>
              </strong>
              <span className="uv-mono-kicker">LETTER OF RECOMMENDATION · UAV &amp; GENAI</span>
            </div>
            <div className="uv-corner-block uv-corner-right">
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>
                SIH <span className="uv-serif-italic">Top 100 Team</span>
              </strong>
              <span className="uv-mono-kicker">ISRO ANTARIKSH HACKATHON &apos;26 · 300+ TEAMS</span>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 05 — DEDICATED EXPERIENCE SECTION (AI TECH INTERN AT BSERC + DEF-SPACE) */}
      <section id="experience" className="uv-chapter">
        <div className="uv-container">
          <div style={{ marginBottom: 28 }}>
            <span className="uv-mono-kicker">(05) WORK EXPERIENCE &amp; INTERNSHIPS</span>
            <h2 className="uv-serif-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}>
              AI Tech Intern &amp; <span className="uv-serif-italic">Research Roles</span>
            </h2>
          </div>

          <div className="uv-exp-grid">
            {EXPERIENCE_ROLES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                className="uv-exp-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
              >
                <div className="uv-exp-top">
                  <span className="uv-mono-kicker">{exp.period} · {exp.location}</span>
                  {exp.badge && (
                    <span className="uv-glass-tag" style={{ borderColor: 'rgba(239,230,207,0.45)' }}>
                      <Award size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                      {exp.badge}
                    </span>
                  )}
                </div>

                <h3>{exp.role}</h3>
                <div className="uv-exp-org">{exp.organization}</div>
                <p>{exp.summary}</p>

                <ul className="uv-exp-bullets">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="uv-exp-foot">
                  <div className="uv-tags-row" style={{ marginBottom: 0 }}>
                    {exp.stack.map((s) => (
                      <span key={s} className="uv-glass-tag">
                        {s}
                      </span>
                    ))}
                  </div>
                  {exp.credentialId && (
                    <span className="uv-mono-kicker" style={{ fontSize: 10 }}>
                      ID: {exp.credentialId}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 06 — THE JOURNEY GLOWING TUNNEL PORTALS */}
      <section id="journey" className="uv-chapter" style={{ gap: 48 }}>
        <div className="uv-container uv-journey-stack">
          {JOURNEY_MILESTONES.map((step) => (
            <motion.div
              key={step.id}
              className="uv-journey-card"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="uv-mono-kicker">{step.indexLabel}</div>
              <div className="uv-journey-year">{step.year}</div>
              <div className="uv-journey-role">{step.role}</div>
              <div style={{ color: 'rgba(246,243,235,0.85)', fontSize: 15, marginTop: 4 }}>{step.org}</div>
              <div className="uv-mono-kicker" style={{ marginTop: 12, opacity: 0.78 }}>
                {step.meta}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CHAPTER 07 — ALL 17 VERIFIED CERTIFICATIONS ARCHIVE */}
      <section id="credentials" className="uv-chapter">
        <div className="uv-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 18, marginBottom: 20 }}>
            <div>
              <span className="uv-mono-kicker">(07) COMPLETE CREDENTIALS ARCHIVE</span>
              <h2 className="uv-serif-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}>
                All <span className="uv-serif-italic">{UNIVERSE_CREDENTIALS.length} certifications</span>
              </h2>
            </div>

            <label className="uv-cred-search">
              <Search size={14} color="#D5C192" />
              <input
                type="search"
                aria-label="Search certifications"
                placeholder="Search BSERC, Microsoft, Google, ID..."
                value={credQuery}
                onChange={(e) => setCredQuery(e.target.value)}
              />
            </label>
          </div>

          <div className="uv-tags-row uv-cred-tabs" style={{ marginBottom: 20 }} role="tablist" aria-label="Filter certificates">
            {CRED_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={credTab === t.id}
                className={credTab === t.id ? 'uv-btn-gold' : 'uv-btn-ghost'}
                onClick={() => setCredTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {visibleCredentials.length === 0 ? (
            <div className="uv-cred-empty" role="status">
              <p>No certifications match your search or filter.</p>
              <button
                type="button"
                className="uv-btn-gold"
                onClick={() => {
                  setCredQuery('');
                  setCredTab('all');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="uv-creds-arc">
            {visibleCredentials.map((cred) => {
              const isFlipped = Boolean(flippedCredIds[cred.id]);
              return (
                <div key={cred.id} className="uv-cred-flip-wrap">
                  <motion.div
                    className="uv-cred-flip-inner"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    onClick={() => toggleCredFlip(cred.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isFlipped}
                    aria-label={`${cred.title} — click to ${isFlipped ? 'flip back' : 'flip and view certificate'}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleCredFlip(cred.id);
                      }
                    }}
                  >
                    {/* FRONT FACE */}
                    <div className="uv-cred-face uv-cred-front">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="uv-mono-kicker">{cred.issuer}</span>
                        <span className="uv-mono-kicker">{cred.year}</span>
                      </div>

                      <div style={{ display: 'flex', gap: 10, alignItems: 'center', margin: '8px 0' }}>
                        {cred.badgeImage && (
                          <img
                            src={resolveAssetUrl(cred.badgeImage)}
                            alt={cred.title}
                            loading="lazy"
                            decoding="async"
                            style={{ width: 42, height: 42, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                          />
                        )}
                        <h4 style={{ margin: 0 }}>{cred.title}</h4>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <span className="uv-mono-kicker" style={{ fontSize: 10 }}>
                          {cred.credentialId ? `ID: ${cred.credentialId}` : cred.highlight ?? 'VERIFIED'}
                        </span>
                        <span className="uv-flip-cue">
                          <RotateCw size={11} /> Flip
                        </span>
                      </div>
                    </div>

                    {/* BACK FACE — FLIPPED CERTIFICATE / RECOMMENDATION SHEET */}
                    <div className="uv-cred-face uv-cred-back">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px dashed rgba(235,224,195,0.28)', paddingBottom: 6 }}>
                        <span className="uv-mono-kicker" style={{ fontSize: 9.5 }}>
                          <ShieldCheck size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                          YASH PARDESHI
                        </span>
                        <span className="uv-mono-kicker" style={{ fontSize: 9.5 }}>
                          {cred.issuer}
                        </span>
                      </div>

                      <p className="uv-cred-back-summary">{cred.citationSummary}</p>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <span className="uv-flip-cue">
                          <RotateCw size={11} /> Back
                        </span>
                        <button
                          type="button"
                          className="uv-btn-ghost"
                          style={{ padding: '5px 10px', fontSize: 10.5 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCred(cred);
                          }}
                        >
                          <Maximize2 size={11} /> Full View
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
            </div>
          )}
        </div>
      </section>

      {/* CHAPTER 08 — CONTACT & RESUME PDF */}
      <section id="contact" className="uv-chapter" style={{ minHeight: 'auto', paddingBottom: 72 }}>
        <div className="uv-container">
          <div className="uv-contact-box">
            <div>
              <span className="uv-mono-kicker">(08) TRANSMIT</span>
              <h2 className="uv-serif-title" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.7rem)', marginBottom: 12 }}>
                Let&apos;s build something <span className="uv-serif-italic">timeless.</span>
              </h2>
              <p style={{ color: 'rgba(246,243,235,0.7)', fontSize: 14, lineHeight: 1.65, marginBottom: 20 }}>
                Open to Software Engineering, AI/ML, Computer Vision, and interactive WebGL opportunities.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                <a
                  href={recruiterLinks.gmail}
                  target="_blank"
                  rel="noreferrer"
                  className="uv-btn-gold"
                  style={{ justifyContent: 'center' }}
                >
                  <Mail size={14} /> Email Me Directly
                </a>
                <div className="uv-mail-alt-row">
                  <a href={recruiterLinks.outlook} target="_blank" rel="noreferrer" className="uv-btn-ghost">
                    Send via Outlook
                  </a>
                  <a href={recruiterLinks.mailto} className="uv-btn-ghost">
                    Open Mail App
                  </a>
                </div>
                <button type="button" className="uv-btn-ghost" onClick={handleCopyEmail} style={{ justifyContent: 'space-between' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Mail size={14} /> {PROFILE.email}
                  </span>
                  <span>{copiedEmail ? <Check size={13} /> : <Copy size={13} />}</span>
                </button>
                <div className="uv-btn-ghost" style={{ cursor: 'default' }}>
                  <MapPin size={14} /> {PROFILE.location}
                </div>
              </div>

              <div className="uv-proj-actions">
                <a
                  href={resolveAssetUrl(PROFILE.resumePdf)}
                  download="Yash_Pardeshi_Resume_Photo_2026.pdf"
                  className="uv-btn-gold"
                >
                  <Download size={14} /> Resume (Photo)
                </a>
                <a
                  href={resolveAssetUrl(PROFILE.cvPdf)}
                  download="Yash_Pardeshi_CV_2026.pdf"
                  className="uv-btn-gold"
                >
                  <Download size={14} /> Full CV
                </a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="uv-btn-ghost">
                  <Github size={14} /> GitHub
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="uv-btn-ghost">
                  <Linkedin size={14} /> LinkedIn
                </a>
              </div>
            </div>

            <form onSubmit={handleContact} style={{ display: 'flex', flexDirection: 'column', gap: 12 }} noValidate>
              <input
                className="uv-input"
                aria-label="Your name"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formState === 'err') setFormState('idle');
                }}
              />
              <input
                className="uv-input"
                type="email"
                aria-label="Email address"
                autoComplete="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (formState === 'err') setFormState('idle');
                }}
              />
              <textarea
                className="uv-input"
                aria-label="Project or role details"
                rows={4}
                placeholder="Project or role details..."
                value={msg}
                onChange={(e) => {
                  setMsg(e.target.value);
                  if (formState === 'err') setFormState('idle');
                }}
              />

              <div role="status" aria-live="polite">
                {formState === 'err' && <div className="uv-mono-kicker" style={{ color: '#f87171' }}>Please complete all fields with a valid email address.</div>}
                {formState === 'ok' && (
                  <div className="uv-mono-kicker" style={{ color: '#86efac', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span>Message sent directly to {PROFILE.email}!</span>
                    {formLinks && (
                      <span style={{ color: 'var(--uv-muted)' }}>
                        Also open in{' '}
                        <a href={formLinks.gmail} target="_blank" rel="noreferrer" style={{ color: 'var(--uv-gold)' }}>
                          Gmail
                        </a>{' '}
                        ·{' '}
                        <a href={formLinks.outlook} target="_blank" rel="noreferrer" style={{ color: 'var(--uv-gold)' }}>
                          Outlook
                        </a>
                      </span>
                    )}
                  </div>
                )}
                {formState === 'fallback' && (
                  <div className="uv-mono-kicker" style={{ color: '#fbbf24', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span>Direct relay unavailable — send your drafted message via:</span>
                    {formLinks && (
                      <span style={{ color: 'var(--uv-muted)' }}>
                        <a href={formLinks.gmail} target="_blank" rel="noreferrer" style={{ color: 'var(--uv-gold)' }}>
                          Send via Gmail
                        </a>{' '}
                        ·{' '}
                        <a href={formLinks.outlook} target="_blank" rel="noreferrer" style={{ color: 'var(--uv-gold)' }}>
                          Send via Outlook
                        </a>{' '}
                        ·{' '}
                        <a href={formLinks.mailto} style={{ color: 'var(--uv-gold)' }}>
                          Mail App
                        </a>
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div>
                <button type="submit" className="uv-btn-gold" disabled={formState === 'sending'}>
                  <Send size={13} /> {formState === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              marginTop: 28,
              color: 'rgba(246,243,235,0.55)',
              fontSize: 12,
            }}
          >
            <span>© 2026 {PROFILE.fullName} · {PROFILE.location}</span>
            <span>Three.js + React Three Fiber + Motion Universe</span>
          </div>
        </div>
      </section>

      <UniversePreviewModal project={previewProject} onClose={() => setPreviewProject(null)} />

      <AnimatePresence>
        {selectedCred && (
          <motion.div
            className="uv-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCred(null)}
          >
            <motion.div
              className="uv-modal-card"
              style={{ width: 'min(540px, 100%)' }}
              role="dialog"
              aria-modal="true"
              aria-label={`Credential: ${selectedCred.title}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="uv-mono-kicker">{selectedCred.issuer} · {selectedCred.year}</span>
                <button type="button" className="uv-btn-ghost" onClick={() => setSelectedCred(null)} aria-label="Close credential dialog" title="Close (Esc)">
                  <X size={16} />
                </button>
              </div>
              {selectedCred.badgeImage && (
                <img
                  src={resolveAssetUrl(selectedCred.badgeImage)}
                  alt={selectedCred.title}
                  style={{ width: 80, height: 80, borderRadius: 12, objectFit: 'cover', border: '1px solid rgba(235,224,195,0.28)' }}
                />
              )}
              <h3 style={{ margin: 0, fontSize: 21 }}>{selectedCred.title}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'rgba(246,243,235,0.8)' }}>
                {selectedCred.citationSummary}
              </p>
              {selectedCred.credentialId && (
                <div className="uv-mono-kicker">CREDENTIAL ID: {selectedCred.credentialId}</div>
              )}

              {(selectedCred.linkedinPostUrl || selectedCred.verifyUrl || selectedCred.additionalLinks?.length) && (
                <div className="uv-cred-modal-actions">
                  {selectedCred.linkedinPostUrl && (
                    <a
                      href={selectedCred.linkedinPostUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="uv-btn-gold"
                    >
                      <Linkedin size={14} /> {selectedCred.linkedinPostLabel ?? 'View LinkedIn Post'}{' '}
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {selectedCred.verifyUrl && (
                    <a
                      href={selectedCred.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="uv-btn-ghost"
                    >
                      <ShieldCheck size={14} /> Verify Credential <ExternalLink size={12} />
                    </a>
                  )}
                  {selectedCred.additionalLinks?.map((extra) => (
                    <a
                      key={extra.url}
                      href={extra.url}
                      target="_blank"
                      rel="noreferrer"
                      className="uv-btn-ghost"
                    >
                      <Linkedin size={13} /> {extra.label} <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
