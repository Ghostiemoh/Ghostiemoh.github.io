import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { engagementSteps, faqs, profile, services } from '../utils/portfolioData';
import { Reveal } from '../App.jsx';
import SplitWords from '../utils/SplitWords.jsx';
import { WritingHeader, WritingFooter, setMeta, setCanonical, setSocial } from './WritingChrome';

const URL = 'https://ghostiemoh.com/services';
const TITLE = `Services | ${profile.name}`;
const DESC =
  'Data cleaning, SQL reporting, Excel and Power BI dashboards, and on-chain analysis. What you send, what you get, and a short brief form to start.';

export default function ServicesPage() {
  useEffect(() => {
    document.title = TITLE;
    setMeta('description', DESC);
    setCanonical(URL);
    setSocial('Services', DESC);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <WritingHeader current="services" />
      <main id="main" className="page">
        <div className="wrap">
          <header className="writing-head page-head">
            <p className="eyebrow">Services</p>
            <h1 className="split"><SplitWords text="Bring the messy file. Leave with a decision." /></h1>
            <p className="writing-head-lede">
              Four ways to work together, each built around one question you need
              answered. Every engagement ends with the files, a written read of what
              they show, and the next step I would take.
            </p>
            <div className="page-head-actions">
              <a href="#brief" className="btn btn-solid">Start a brief</a>
              <a href="/#work" className="btn btn-outline">See the case studies</a>
            </div>
          </header>

          <section aria-labelledby="packages-title">
            <h2 id="packages-title" className="page-section-title">Packages</h2>
            <Reveal className="pkg-grid stagger">
              {services.map((s) => (
                <article key={s.id} id={s.id} className="pkg">
                  <p className="service-scope">{s.scope}</p>
                  <h3>{s.title}</h3>
                  <p className="pkg-detail">{s.detail}</p>
                  <dl className="pkg-dl">
                    <div>
                      <dt>You send</dt>
                      <dd>{s.youSend}</dd>
                    </div>
                    <div>
                      <dt>You get</dt>
                      <dd>
                        <ul>
                          {s.youGet.map((g) => (
                            <li key={g}>{g}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </dl>
                  <a href={s.proof.href} className="pkg-proof">
                    Example: {s.proof.label} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </Reveal>
          </section>

          <section aria-labelledby="process-title" className="page-section">
            <h2 id="process-title" className="page-section-title">How it runs</h2>
            <Reveal as="ol" className="steps stagger">
              {engagementSteps.map((step, i) => (
                <li key={step.title}>
                  <span className="flow-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </Reveal>
          </section>

          <section aria-labelledby="brief-title" className="page-section brief-section" id="brief">
            <div className="brief-intro">
              <h2 id="brief-title" className="page-section-title">Start a brief</h2>
              <p>
                Fill in what you know. The form writes the message for you, then opens
                your email app or WhatsApp so you can send it. Nothing is stored on this
                site.
              </p>
              <p className="brief-note">{profile.availability}</p>
            </div>
            <BriefForm />
          </section>

          <section aria-labelledby="faq-title" className="page-section">
            <h2 id="faq-title" className="page-section-title">Questions</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>
      <WritingFooter />
    </>
  );
}

const EMPTY = { name: '', company: '', service: '', question: '', data: '', deadline: '' };

export function briefMessage(f) {
  const lines = [
    `Hi ${profile.name.split(' ')[0]},`,
    '',
    `Service: ${f.service || 'Not sure yet'}`,
    `Question: ${f.question}`,
    `Data: ${f.data || 'Not described yet'}`,
    `Deadline: ${f.deadline || 'Flexible'}`,
    '',
    `${f.name}${f.company ? `, ${f.company}` : ''}`
  ];
  return lines.join('\n');
}

function BriefForm() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const ready = () => {
    if (!form.name.trim() || !form.question.trim()) {
      setError('Add your name and the question you need answered.');
      return false;
    }
    setError('');
    return true;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (!ready()) return;
    const subject = encodeURIComponent(`Project brief: ${form.service || 'data work'}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(
      briefMessage(form)
    )}`;
  };

  const sendWhatsApp = () => {
    if (!ready()) return;
    window.open(`${profile.whatsapp}?text=${encodeURIComponent(briefMessage(form))}`, '_blank', 'noopener');
  };

  return (
    <form className="brief" onSubmit={sendEmail} noValidate>
      <div className="brief-row">
        <label>
          <span>Your name</span>
          <input type="text" value={form.name} onChange={set('name')} autoComplete="name" required />
        </label>
        <label>
          <span>Company <em>(optional)</em></span>
          <input type="text" value={form.company} onChange={set('company')} autoComplete="organization" />
        </label>
      </div>
      <label>
        <span>Which package?</span>
        <select value={form.service} onChange={set('service')}>
          <option value="">Not sure yet</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>The question you need answered</span>
        <textarea rows={3} value={form.question} onChange={set('question')} required />
      </label>
      <label>
        <span>The data <em>(what it is, where it lives, roughly how big)</em></span>
        <textarea rows={2} value={form.data} onChange={set('data')} />
      </label>
      <label>
        <span>When do you need it?</span>
        <input type="text" value={form.deadline} onChange={set('deadline')} placeholder="For example, end of next week" />
      </label>
      {error && (
        <p className="brief-error" role="alert">
          {error}
        </p>
      )}
      <div className="brief-actions">
        <button type="submit" className="btn btn-solid">
          <Mail size={16} aria-hidden="true" />
          Send by email
        </button>
        <button type="button" className="btn btn-outline" onClick={sendWhatsApp}>
          <MessageCircle size={16} aria-hidden="true" />
          Send on WhatsApp
        </button>
      </div>
    </form>
  );
}
