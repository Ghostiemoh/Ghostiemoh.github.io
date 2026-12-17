import React, { useEffect } from 'react';
import { ArrowUpRight, Download, Github } from 'lucide-react';
import { BarFigure, Reveal } from '../App.jsx';
import CountUp from '../utils/CountUp.jsx';
import SplitWords from '../utils/SplitWords.jsx';
import { caseStudies, dataDesk, profile } from '../utils/portfolioData';
import { WritingHeader, WritingFooter, Subscribe, setMeta, setCanonical, setSocial } from './WritingChrome';

const URL = 'https://ghostiemoh.com/nigeria';
const TITLE = `Nigeria Data Desk | ${profile.name}`;
const DESC =
  'Nigeria’s inflation, GDP, and telecoms figures from the latest NBS releases, rebuilt and checked, with a plain read of what each one means and what to watch next.';

export default function DataDesk() {
  useEffect(() => {
    document.title = TITLE;
    setMeta('description', DESC);
    setCanonical(URL);
    setSocial('Nigeria Data Desk', DESC);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <WritingHeader current="nigeria" />
      <main id="main" className="page">
        <div className="wrap">
          <header className="writing-head page-head">
            <p className="eyebrow">Nigeria Data Desk</p>
            <h1 className="split"><SplitWords text="Nigeria’s numbers, rebuilt and read properly." /></h1>
            <p className="writing-head-lede">
              The latest NBS releases on inflation, growth, and telecoms. Each figure is
              recomputed from the underlying tables before it appears here, then given a
              plain read and the one thing to watch in the next release.
            </p>
            <nav className="desk-jump stagger-load" aria-label="Indicators">
              {dataDesk.map((d) => (
                <a key={d.id} href={`#${d.id}`}>
                  <span>{d.indicator}</span>
                  <CountUp as="strong" value={d.headline.value} />
                  <span>{d.period}</span>
                </a>
              ))}
            </nav>
          </header>

          {dataDesk.map((d) => (
            <Indicator key={d.id} desk={d} />
          ))}

          <section className="page-section desk-method" aria-labelledby="desk-method-title">
            <h2 id="desk-method-title" className="page-section-title">How these figures are checked</h2>
            <p>
              Each source workbook is extracted by a script that recomputes the rates NBS
              publishes from the index and level tables underneath them, and refuses to
              build the model if any disagree. The scripts, models, and checks are open on
              GitHub, linked under each indicator.
            </p>
            <p>
              Need a cut that is not here, such as one state, one sector, or your own
              market sized against these figures?{' '}
              <a href="/services#brief">Send a brief</a>.
            </p>
          </section>

          <Subscribe />
        </div>
      </main>
      <WritingFooter />
    </>
  );
}

function Indicator({ desk }) {
  const study = caseStudies.find((c) => c.slug === desk.caseSlug);
  return (
    <section id={desk.id} className="indicator" aria-labelledby={`${desk.id}-title`}>
      <div className="indicator-head">
        <p className="eyebrow">
          {desk.indicator} <span aria-hidden="true">&middot;</span> {desk.period}
        </p>
        <h2 id={`${desk.id}-title`}>{study.title}</h2>
        <p className="indicator-source">
          Source: {desk.source}. {desk.cadence}
        </p>
      </div>

      <div className="indicator-grid">
        <div>
          <div className="indicator-headline">
            <CountUp className="indicator-value" value={desk.headline.value} />
            <span className="indicator-label">{desk.headline.label}</span>
          </div>
          <Reveal as="dl" className="indicator-figures stagger">
            {desk.figures.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </Reveal>
          <dl className="field-grid indicator-read">
            <div className="field">
              <dt>The read</dt>
              <dd>{desk.read}</dd>
            </div>
            <div className="field field--rec">
              <dt>Watch next</dt>
              <dd>{desk.watch}</dd>
            </div>
          </dl>
          <div className="project-links">
            <a href={desk.writing}>
              Full write-up <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={desk.pdf}>
              <Download size={13} aria-hidden="true" /> PDF report
            </a>
            <a href={desk.repo} target="_blank" rel="noreferrer">
              <Github size={13} aria-hidden="true" /> Scripts and model
            </a>
          </div>
        </div>

        {study.chart && (
          <figure className="indicator-figure">
            <BarFigure chart={study.chart} title={`${desk.indicator} ${study.title}`} desc={study.finding} />
            <figcaption className="figure-caption">
              <span className="figure-caption-tag" aria-hidden="true">What to notice</span>
              {study.chart.caption}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
