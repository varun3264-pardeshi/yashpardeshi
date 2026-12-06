import { describe, expect, it } from 'vitest';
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
} from '../../data/universeData';

describe('Universe Portfolio Data & Verification', () => {
  it('enforces city-only location, cosmic portrait path, and about dossier', () => {
    expect(PROFILE.location).toBe('Indore, MP, India');
    expect(PROFILE.portrait).toBe('/assets/yash-portrait-cosmic.png');
    expect(PROFILE.resumePdf).toBe('/assets/Yash_Pardeshi_Resume_Photo_2026.pdf');
    expect(PROFILE.cvPdf).toBe('/assets/Yash_Pardeshi_CV_2026.pdf');
    expect(PROFILE.resumePdf).not.toBe(PROFILE.cvPdf);
    expect(ABOUT_PROFILE.paragraphs.length).toBeGreaterThanOrEqual(2);
    expect(ABOUT_PROFILE.pillars).toHaveLength(3);
    expect(resolveAssetUrl('https://example.com/a')).toBe('https://example.com/a');
    expect(resolveAssetUrl('/assets/yash-portrait-cosmic.png')).toContain('assets/yash-portrait-cosmic.png');
  });

  it('wires all 6 GitHub repositories, live GitHub Pages URLs, and Military Intel Streamlit live app', () => {
    expect(UNIVERSE_PROJECTS).toHaveLength(6);
    expect(UNIVERSE_PROJECTS.find((p) => p.id === 'everyday-toolkit')?.previewUrl).toBe(
      'https://varun3264-pardeshi.github.io/offline-digital-tools/'
    );
    expect(UNIVERSE_PROJECTS.find((p) => p.id === 'cd-uav-3d')?.previewUrl).toBe(
      'https://varun3264-pardeshi.github.io/Cropped-Delta-UAV-Analysis/index.html'
    );
    expect(UNIVERSE_PROJECTS.find((p) => p.id === 'antariksh-sankalp')?.previewUrl).toBe(
      'https://varun3264-pardeshi.github.io/project-iSRO-/'
    );
    const military = UNIVERSE_PROJECTS.find((p) => p.id === 'military-intel-ai');
    expect(military?.liveUrl).toBe(
      'https://varun3264-pardeshi-ai-based-military-intelligence-an-app-lnvm5n.streamlit.app/Home'
    );
    expect(military?.previewUrl).toContain('?embed=true');
  });

  it('includes dedicated AI Tech Intern experience section and full 17-item certificate archive', () => {
    expect(EXPERIENCE_ROLES.length).toBeGreaterThanOrEqual(4);
    const aiTech = EXPERIENCE_ROLES.find((r) => r.id === 'bserc-ai-tech-intern');
    expect(aiTech?.role).toContain('AI Tech Intern');
    expect(aiTech?.credentialId).toBe('BSERC-2026-AI-0182');
    expect(TOOLKIT_CATEGORIES).toHaveLength(6);
    expect(NUMBER_BARS).toHaveLength(4);
    expect(JOURNEY_MILESTONES).toHaveLength(3);
    expect(UNIVERSE_CREDENTIALS.length).toBeGreaterThanOrEqual(17);
    const ids = UNIVERSE_CREDENTIALS.map((c) => c.credentialId).filter(Boolean).join(' ');
    expect(ids).toContain('BSERC-2026-AI-0216');
    expect(ids).toContain('BSERC-2026-AI-0182');
    expect(ids).toContain('2W3TTFPT91ED');
    expect(ids).toContain('48r7pv7db29v');
    expect(ids).toContain('2026H2S06BAH-P36696');
    for (const cred of UNIVERSE_CREDENTIALS) {
      expect(cred.linkedinPostUrl).toBeTruthy();
      expect(cred.linkedinPostUrl).toMatch(/^https:\/\/www\.linkedin\.com\//);
    }
  });
});
