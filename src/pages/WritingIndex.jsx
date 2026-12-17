import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile, writingSeries } from '../utils/portfolioData';
import { posts } from './writingData';
import SplitWords from '../utils/SplitWords.jsx';
import {
  WritingHeader,
  WritingFooter,
  Subscribe,
  setMeta,
  setCanonical,
  setSocial
} from './WritingChrome';

const TITLE = `Writing | ${profile.name}`;
const DESC =
  'Long-form write-ups of data analysis work: the question, the first reading that turned out wrong, and the number a decision could rest on.';

function initialSeries() {
  if (typeof window === 'undefined') return '';
  const s = new URLSearchParams(window.location.search).get('series') || '';
  return writingSeries.some((x) => x.id === s) ? s : '';
}

export default function WritingIndex() {
  const [series, setSeries] = useState(initialSeries);
  const shown = series ? posts.filter((p) => p.series === series) : posts;

  const choose = (id) => {
    setSeries(id);
    const url = id ? `/writing?series=${id}` : '/writing';
    window.history.replaceState(null, '', url);
  };

  useEffect(() => {
    document.title = TITLE;
    setMeta('description', DESC);
    setCanonical('https://ghostiemoh.com/writing');
    setSocial('Writing', DESC);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <WritingHeader current="writing" />
      <main id="main" className="writing-wrap">
        <header className="writing-head">
          <p className="eyebrow">Writing</p>
          <h1 className="split"><SplitWords text="Analysis, written out in full." /></h1>
          <p className="writing-head-lede">
            Each piece takes one dataset and walks the whole path: the question, the
            first reading that turned out to be wrong, what I checked, and the figure a
            decision could rest on.
          </p>
        </header>

        <div className="series-filter" role="group" aria-label="Filter by series">
          {[{ id: '', label: 'All' }, ...writingSeries].map((s) => (
            <button
              key={s.id || 'all'}
              type="button"
              aria-pressed={series === s.id}
              onClick={() => choose(s.id)}
            >
              {s.label}
              <span className="series-count">
                {s.id ? posts.filter((p) => p.series === s.id).length : posts.length}
              </span>
            </button>
          ))}
        </div>

        <ul className="post-list stagger-load" key={series || 'all'}>
          {shown.map((post) => (
            <li key={post.slug}>
              <a href={`/writing/${post.slug}`}>
                {post.thumbnail && (
                  <img
                    className="post-list-thumb"
                    src={post.thumbnail}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width="240"
                    height="135"
                  />
                )}
                <span className="post-list-text">
                  <span className="post-list-meta">
                    {seriesLabel(post.series)} <span aria-hidden="true">&middot;</span>{' '}
                    {post.dateLabel} <span aria-hidden="true">&middot;</span>{' '}
                    {post.readingMinutes} min read
                  </span>
                  <span className="post-list-title">{post.title}</span>
                  <span className="post-list-desc">{post.description}</span>
                  <span className="post-list-more">
                    Read <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <Subscribe />
      </main>
      <WritingFooter />
    </>
  );
}

function seriesLabel(id) {
  return writingSeries.find((s) => s.id === id)?.label || '';
}
