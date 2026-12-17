import { describe, it, expect } from 'vitest';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import {
  caseStudies,
  dataDesk,
  engagementSteps,
  faqs,
  services,
  tools,
  writingSeries
} from './portfolioData';
import { posts } from '../pages/writingData';
import { briefMessage } from '../pages/ServicesPage.jsx';

const publicDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../public');
const DASHES = /[\u2013\u2014]/;

function strings(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out));
  return out;
}

function humanSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

describe('standalone page content', () => {
  it('uses no em or en dashes', () => {
    for (const s of strings({ dataDesk, engagementSteps, faqs, services, tools, writingSeries })) {
      expect(DASHES.test(s), s).toBe(false);
    }
  });

  it('gives every service package what the client sends, gets, and a proof link', () => {
    const ids = new Set();
    for (const s of services) {
      expect(s.id).toMatch(/^[a-z]+$/);
      ids.add(s.id);
      expect(s.youSend).toBeTruthy();
      expect(s.youGet.length).toBeGreaterThan(0);
      expect(s.proof.href).toMatch(/^\//);
    }
    expect(ids.size).toBe(services.length);
  });

  it('only quotes Data Desk numbers that appear in the source case study', () => {
    for (const d of dataDesk) {
      const study = caseStudies.find((c) => c.slug === d.caseSlug);
      expect(study, d.caseSlug).toBeTruthy();
      const source = strings(study).join(' ');
      const { writing, repo, pdf, caseSlug, id, ...quoted } = d;
      for (const text of strings(quoted)) {
        for (const num of text.match(/\d[\d,]*(?:\.\d+)?/g) || []) {
          expect(source.includes(num), `${d.id}: "${num}" in "${text}"`).toBe(true);
        }
      }
    }
  });

  it('links every Data Desk entry to files and posts that exist', () => {
    for (const d of dataDesk) {
      expect(existsSync(resolve(publicDir, d.pdf.slice(1))), d.pdf).toBe(true);
      expect(posts.some((p) => `/writing/${p.slug}` === d.writing), d.writing).toBe(true);
    }
  });

  it('lists only downloads that exist, at their real size', () => {
    for (const item of tools.flatMap((g) => g.items)) {
      if (/^https?:/.test(item.href)) continue;
      const path = resolve(publicDir, item.href.slice(1));
      expect(existsSync(path), item.href).toBe(true);
      expect(item.size, item.href).toBe(humanSize(statSync(path).size));
    }
  });

  it('puts every post in a known series', () => {
    const ids = writingSeries.map((s) => s.id);
    for (const p of posts) expect(ids, p.slug).toContain(p.series);
  });

  it('writes a brief message with the answers and safe defaults', () => {
    const msg = briefMessage({ name: 'Ada', company: '', service: '', question: 'Why did churn rise?', data: '', deadline: '' });
    expect(msg).toContain('Question: Why did churn rise?');
    expect(msg).toContain('Service: Not sure yet');
    expect(msg).toContain('Deadline: Flexible');
    expect(msg.trim().endsWith('Ada')).toBe(true);
  });
});
