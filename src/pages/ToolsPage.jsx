import React, { useEffect } from 'react';
import { ArrowUpRight, Download, Github } from 'lucide-react';
import { profile, tools } from '../utils/portfolioData';
import { Reveal } from '../App.jsx';
import SplitWords from '../utils/SplitWords.jsx';
import { WritingHeader, WritingFooter, setMeta, setCanonical, setSocial } from './WritingChrome';

const URL = 'https://ghostiemoh.com/tools';
const TITLE = `Free tools and files | ${profile.name}`;
const DESC =
  'Free Power BI custom visuals, including a Nigeria hex tile map and a dumbbell chart, plus the real workbooks and report files behind each case study.';

const isExternal = (href) => /^https?:/.test(href);

export default function ToolsPage() {
  useEffect(() => {
    document.title = TITLE;
    setMeta('description', DESC);
    setCanonical(URL);
    setSocial('Free tools and files', DESC);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <WritingHeader current="tools" />
      <main id="main" className="page">
        <div className="wrap">
          <header className="writing-head page-head">
            <p className="eyebrow">Tools</p>
            <h1 className="split"><SplitWords text="Free tools and the files behind the work." /></h1>
            <p className="writing-head-lede">
              Custom Power BI visuals I wrote when the built-in ones were not enough, and
              the real workbooks behind the case studies. Free to download and use. A
              credit or a link back is appreciated.
            </p>
          </header>

          {tools.map((group) => (
            <section key={group.group} className="tool-group" aria-labelledby={slug(group.group)}>
              <div className="tool-group-head">
                <h2 id={slug(group.group)} className="page-section-title">{group.group}</h2>
                {group.note && <p>{group.note}</p>}
              </div>
              <Reveal as="ul" className="tool-list stagger">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <div className="tool-text">
                      <h3>{item.name}</h3>
                      <p>{item.detail}</p>
                      <p className="tool-meta">
                        <span>{item.kind}</span>
                        {item.size && <span>{item.size}</span>}
                        {item.seen && (
                          <a href={item.seen.href} {...(isExternal(item.seen.href) ? { target: '_blank', rel: 'noreferrer' } : {})}>
                            {item.seen.label}
                          </a>
                        )}
                      </p>
                    </div>
                    {isExternal(item.href) ? (
                      <a href={item.href} target="_blank" rel="noreferrer" className="btn btn-outline tool-btn">
                        <Github size={15} aria-hidden="true" />
                        Open
                        <span className="sr-only"> {item.name} on GitHub</span>
                      </a>
                    ) : (
                      <a href={item.href} download className="btn btn-outline tool-btn">
                        <Download size={15} aria-hidden="true" />
                        Download
                        <span className="sr-only"> {item.name}</span>
                      </a>
                    )}
                  </li>
                ))}
              </Reveal>
            </section>
          ))}

          <section className="page-section desk-method" aria-labelledby="custom-title">
            <h2 id="custom-title" className="page-section-title">Need a visual Power BI does not have?</h2>
            <p>
              Both visuals here exist because Power BI had no built-in way to show what
              the report needed. If yours has the same gap, <a href="/services#brief">send a brief</a> or see the{' '}
              <a href="/services#dashboard">dashboard package <ArrowUpRight size={12} aria-hidden="true" /></a>.
            </p>
          </section>
        </div>
      </main>
      <WritingFooter />
    </>
  );
}

function slug(text) {
  return `tools-${text.replace(/\W+/g, '-').toLowerCase()}`;
}
