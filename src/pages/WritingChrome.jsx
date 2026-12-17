import React from 'react';
import { profile } from '../utils/portfolioData';

// Navigation shared by every page outside the homepage.
export const SUB_NAV = [
  { key: 'work', label: 'Work', href: '/' },
  { key: 'services', label: 'Services', href: '/services' },
  { key: 'nigeria', label: 'Data desk', href: '/nigeria' },
  { key: 'tools', label: 'Tools', href: '/tools' },
  { key: 'writing', label: 'Writing', href: '/writing' }
];

export function WritingHeader({ current }) {
  return (
    <header className="site-header site-header--writing">
      <div className="wrap header-inner">
        <a href="/" className="wordmark">
          <span className="wordmark-mark" aria-hidden="true">MA</span>
          <span className="wordmark-text">
            <span>{profile.name}</span>
            <span>{profile.title}</span>
          </span>
        </a>
        <nav className="header-nav writing-nav" aria-label="Primary">
          {SUB_NAV.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="nav-link"
              aria-current={current === item.key ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

// Ways to follow new reports. There is no mailing list service behind the
// site, so email sign-up is a pre-written message to the author.
export function Subscribe() {
  const subject = encodeURIComponent('Add me to new reports');
  const body = encodeURIComponent(
    'Hi, please add me to the list for new reports.\n\nSeries I care about (Nigeria in numbers, On-chain, Business dashboards, or all):\n'
  );
  return (
    <aside className="subscribe" aria-labelledby="subscribe-title">
      <p className="eyebrow">Get new reports</p>
      <h2 id="subscribe-title">One dataset, read properly, when it is ready.</h2>
      <p>
        A new piece lands when a release is worth reading closely: a fresh NBS
        publication, a move on-chain, or a dataset with a story in it. Pick a series,
        or take them all.
      </p>
      <div className="subscribe-actions">
        <a href={`mailto:${profile.email}?subject=${subject}&body=${body}`} className="btn btn-solid">
          Join by email
        </a>
        <a href="/rss.xml" className="btn btn-outline">RSS feed</a>
        <a href={profile.twitter} target="_blank" rel="noreferrer" className="btn btn-outline">
          Follow on X
        </a>
        <a href={profile.telegram} target="_blank" rel="noreferrer" className="btn btn-outline">
          Telegram
        </a>
      </div>
    </aside>
  );
}

export function WritingFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. {profile.location}.
        </p>
        <div className="footer-links">
          <a href="/">Work</a>
          <a href="/services">Services</a>
          <a href="/rss.xml">RSS</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.twitter} target="_blank" rel="noreferrer">X</a>
        </div>
        <p className="footer-colophon">Built with React and Vite. No trackers.</p>
      </div>
    </footer>
  );
}

export function setMeta(name, content) {
  if (typeof document === 'undefined') return;
  setContentTag(`meta[name="${name}"]`, () => {
    const el = document.createElement('meta');
    el.setAttribute('name', name);
    return el;
  }, content);
}

function setContentTag(selector, make, content) {
  let el = document.querySelector(selector);
  if (!el) {
    el = make();
    document.head.appendChild(el);
  }
  el.setAttribute('content', content || '');
}

// Point the canonical link, and the Open Graph URL, at this page rather than
// letting them inherit the homepage value baked into index.html.
export function setCanonical(url) {
  if (typeof document === 'undefined') return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
  setContentTag('meta[property="og:url"]', () => {
    const el = document.createElement('meta');
    el.setAttribute('property', 'og:url');
    return el;
  }, url);
}

export function setSocial(title, description, image = 'https://ghostiemoh.com/og.png') {
  if (typeof document === 'undefined') return;
  for (const prop of ['og:image', 'twitter:image']) {
    setContentTag(`meta[property="${prop}"], meta[name="${prop}"]`, () => {
      const el = document.createElement('meta');
      el.setAttribute('property', prop);
      return el;
    }, image);
  }
  for (const prop of ['og:title', 'twitter:title']) {
    setContentTag(`meta[property="${prop}"], meta[name="${prop}"]`, () => {
      const el = document.createElement('meta');
      el.setAttribute('property', prop);
      return el;
    }, title);
  }
  for (const prop of ['og:description', 'twitter:description']) {
    setContentTag(`meta[property="${prop}"], meta[name="${prop}"]`, () => {
      const el = document.createElement('meta');
      el.setAttribute('property', prop);
      return el;
    }, description);
  }
}
