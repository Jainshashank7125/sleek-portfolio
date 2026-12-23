'use client';

import ThemeSwitch from '@/components/common/ThemeSwitch';
import { Link, useTransitionRouter } from 'next-view-transitions';
import React, { useEffect, useRef, useState } from 'react';

import { EMAIL, consoleSteps, jobs, owns, projects, tools } from './content';
import { initRedesign } from './init';
import './redesign.css';

// The splash plays on every full page load, not on client-side navigation back home.
let introPlayed = false;

const cssVars = (v: Record<string, string | number>) => v as React.CSSProperties;

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const Plus = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const Diag = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

const NAME = 'Shashank Jain';

export default function Redesign() {
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useTransitionRouter();
  const [introOn] = useState(() => !introPlayed);

  useEffect(() => {
    introPlayed = true;
    if (!rootRef.current) return;
    return initRedesign(rootRef.current, {
      introOn,
      navigate: (href) => router.push(href),
    });
  }, [introOn, router]);

  let ci = 0;

  return (
    <div ref={rootRef} className={`rd${introOn ? '' : ' no-intro'}`}>
      <div className="splash" id="splash" aria-hidden="true">
        <div className="shutters o">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <i key={k} style={cssVars({ '--k': k })} />
          ))}
        </div>
        <div className="shutters b">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <i key={k} style={cssVars({ '--k': k })} />
          ))}
        </div>
        <div className="splash-grid" />
        <ol className="boot">
          <li>booting portfolio</li>
          <li>
            connecting postgres <b>ok</b>
          </li>
          <li>
            terraform apply <b>ok</b>
          </li>
          <li>8 projects · 3 roles loaded</li>
          <li>ready</li>
        </ol>
        <div className="splash-in">
          <p className="splash-name" id="splashName" data-name={NAME}>
            Shashank <span className="sc">Jain</span>
          </p>
          <p className="splash-sub">
            <span>Full-stack engineer</span>
            <span>Backend systems</span>
            <span>AI applications</span>
          </p>
        </div>
        <div className="splash-foot">
          <span className="splash-count" id="splashCount">
            000
          </span>
          <div className="splash-bar">
            <i />
          </div>
          <span className="splash-hint">Click to skip</span>
        </div>
      </div>

      <header className="nav" id="nav">
        <a className="brand" href="#top" aria-label="Shashank Jain, home">
          <span className="mark" aria-hidden="true">
            SJ
          </span>
          <span className="brand-name">Shashank Jain</span>
        </a>
        <nav aria-label="Primary">
          <ul className="links" id="links">
            <li><a href="#own">What I own</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#writing">Writing</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <span className="pill" id="pill" aria-hidden="true" />
        </nav>
        <div className="nav-r">
          <ThemeSwitch />
          <button className="kbd-btn" id="cmdOpen" type="button" aria-haspopup="dialog" aria-controls="cmd">
            <span>Jump to</span>
            <kbd>⌘K</kbd>
          </button>
        </div>
        <span className="progress" aria-hidden="true" />
      </header>

      <section className="hero" id="top">
        <div className="hero-top band">
          <div className="hero-meta">
            <p className="status">
              <span className="dot" aria-hidden="true" />
              Full stack engineer · backend and infrastructure
            </p>
            <p className="meta-r">Distributed systems · Multi-tenant SaaS · Event-driven architecture</p>
          </div>
          <h1 className="name" id="name" aria-label={NAME}>
            {NAME.split(' ').map((w, wi) => (
              <React.Fragment key={w}>
                {wi > 0 && ' '}
                <span className="wd" aria-hidden="true">
                  {[...w].map((c) => {
                    const i = ci++;
                    return (
                      <span key={i} className="ch" style={cssVars({ '--i': i })}>
                        {c}
                      </span>
                    );
                  })}
                </span>
              </React.Fragment>
            ))}
          </h1>
        </div>
        <div className="hero-grid band">
          <div className="hero-copy">
            <p className="tag">
              <span className="line"><span>I own the backend,</span></span>
              <span className="line"><span>the infrastructure</span></span>
              <span className="line"><span>and the <mark>hard parts.</mark></span></span>
            </p>
            <p className="lede">
              Full stack engineer with 4+ years taking systems from design to production: APIs and data models,
              async pipelines, AWS infrastructure and the production debugging that follows. I&apos;ve shipped for
              enterprise SaaS, fintech and healthcare, and I build LLM agents where they earn their place.
            </p>
            <div className="ctas">
              <a className="btn primary magnetic" href="#work">
                <span>See selected work</span>
                <Arrow />
              </a>
              <Link className="btn ghost" href="/resume">
                Résumé
              </Link>
              <button className="btn ghost copy" type="button" data-copy={EMAIL}>
                <span>Copy email</span>
              </button>
            </div>
          </div>
          <figure className="console" id="console" aria-label="Illustration of a service release moving from tests to production, step by step">
            <div className="console-bar">
              <span className="console-title">release / api-service</span>
              <span className="console-state" id="cState">running</span>
            </div>
            <ol className="steps" id="steps">
              {consoleSteps.map((s) => (
                <li key={s.b}>
                  <span className="tick" />
                  <div>
                    <b>{s.b}</b>
                    <small>{s.s}</small>
                  </div>
                </li>
              ))}
            </ol>
            <div className="console-foot">
              <div className="track" aria-hidden="true">
                <span id="cBar" />
              </div>
              <code id="cLog">rollout complete · alarms quiet</code>
            </div>
            <figcaption>Illustrative release of the kind of system I own. No real data.</figcaption>
          </figure>
        </div>
        <div className="marquee" aria-label="Tools I work with">
          <ul className="marquee-track">
            {tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
            {tools.map((t) => (
              <li key={'d' + t} className="dup" aria-hidden="true">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="own band" id="own" aria-labelledby="own-h">
        <h2 className="h2 reveal" id="own-h">What I own, end to end</h2>
        <figure className="arch" id="arch" aria-label="Diagram: a production system at the centre, connected to backend APIs, PostgreSQL, AWS with Terraform, event pipelines, AI applications and multi-tenant SaaS">
          <svg viewBox="0 0 1200 380" role="presentation">
            <g className="wires">
              <path id="w1" className="wire" d="M480,175 H360 V82 H240" />
              <path id="w2" className="wire" d="M480,205 H360 V298 H240" />
              <path id="w3" className="wire" d="M600,150 V74" />
              <path id="w4" className="wire" d="M720,175 H840 V82 H960" />
              <path id="w5" className="wire" d="M720,205 H840 V298 H960" />
              <path id="w6" className="wire" d="M600,230 V306" />
            </g>
            <g className="packets">
              {[
                ['w1', '2.6s', '0s'],
                ['w2', '3.1s', '-1s'],
                ['w3', '1.6s', '-.4s'],
                ['w4', '2.8s', '-1.6s'],
                ['w5', '3.3s', '-.7s'],
                ['w6', '1.8s', '-1.1s'],
              ].map(([w, dur, begin]) => (
                <rect key={w} width="10" height="10" x="-5" y="-5">
                  <animateMotion dur={dur} begin={begin} repeatCount="indefinite">
                    <mpath href={'#' + w} />
                  </animateMotion>
                </rect>
              ))}
            </g>
            {[
              { x: 40, y: 50, t: 'Backend APIs', s: 'Spring Boot · FastAPI', d: '.15s' },
              { x: 40, y: 266, t: 'PostgreSQL', s: 'schemas · tuning', d: '.25s' },
              { x: 500, y: 10, t: 'AWS + Terraform', s: 'ECS · Lambda · SQS', d: '.35s' },
              { x: 960, y: 50, t: 'Event pipelines', s: 'idempotent · DLQ', d: '.45s' },
              { x: 960, y: 266, t: 'AI applications', s: 'LLM agents · evals', d: '.55s' },
              { x: 500, y: 306, t: 'Multi-tenant SaaS', s: 'RBAC · isolation', d: '.65s' },
            ].map((n) => (
              <g key={n.t} className="node" style={cssVars({ '--d': n.d })}>
                <rect x={n.x} y={n.y} width="200" height="64" />
                <text x={n.x + 100} y={n.y + 30}>{n.t}</text>
                <text className="sm" x={n.x + 100} y={n.y + 50}>{n.s}</text>
              </g>
            ))}
            <g className="node core" style={cssVars({ '--d': '0s' })}>
              <rect x="480" y="150" width="240" height="80" />
              <text x="600" y="186">Production system</text>
              <text className="sm" x="600" y="208">owned end to end</text>
            </g>
          </svg>
        </figure>
        <ul className="own-grid">
          {owns.map((o) => (
            <li key={o.h} className="reveal">
              <h3>{o.h}</h3>
              <p>{o.p}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="results band" id="results" aria-labelledby="results-h">
        <h2 className="h2 reveal" id="results-h">Results from systems I owned in production</h2>
        <ul className="stats">
          <li className="stat reveal">
            <p className="num"><span data-count="85" data-suffix=" s">85 s</span></p>
            <p className="was">from ~19 minutes</p>
            <p>A 14,400-page document pipeline, redesigned to skip unneeded work, with ~5.5 GB of memory removed.</p>
          </li>
          <li className="stat reveal">
            <p className="num"><span data-count="65" data-suffix="%">65%</span></p>
            <p className="was">lower API latency</p>
            <p>Query tuning and Redis caching on multi-tenant enterprise services.</p>
          </li>
          <li className="stat reveal">
            <p className="num"><span data-count="300" data-suffix="+">300+</span></p>
            <p className="was">auditable business rules</p>
            <p>A runtime-configurable Drools engine across 15+ client organisations, changed without a deploy.</p>
          </li>
          <li className="stat reveal">
            <p className="num"><span data-count="99.9" data-suffix="%">99.9%</span></p>
            <p className="was">platform uptime</p>
            <p>Async aggregation for 50+ tenants processing 50K+ records a day.</p>
          </li>
        </ul>
      </section>

      <section className="work band" id="work" aria-labelledby="work-h">
        <div className="head reveal">
          <h2 className="h2" id="work-h">Selected work</h2>
          <p className="sub">
            Backend, infrastructure and reliability work across enterprise SaaS, fintech and healthcare. Shared at the
            level of architecture and outcomes. Open any card for more.
          </p>
        </div>
        <div className="bento" id="bento">
          {projects.map((p) => (
            <article key={p.id} className={`card ${p.size}`} data-id={p.id}>
              <span className="k">{p.kicker}</span>
              <h3>
                <button className="stretch" type="button" aria-haspopup="dialog">
                  {p.title}
                </button>
              </h3>
              <p>{p.blurb}</p>
              {p.big ? (
                <span className="big">{p.big}</span>
              ) : (
                <span className="chips">
                  {p.stack.slice(0, 4).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </span>
              )}
              <span className="open" aria-hidden="true">
                <Plus />
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="story band" id="story" aria-labelledby="story-h">
        <div className="story-grid">
          <div className="story-sticky">
            <h2 className="h2" id="story-h">How a 19-minute job became 85 seconds</h2>
            <div className="race" aria-label="Processing time before and after">
              <div className="race-row">
                <span>Before</span>
                <div className="race-bar"><i className="slow" style={cssVars({ '--w': '100%' })} /></div>
                <b>~19 min</b>
              </div>
              <div className="race-row">
                <span>After</span>
                <div className="race-bar"><i className="fast" style={cssVars({ '--w': '7.5%' })} /></div>
                <b>~85 s</b>
              </div>
            </div>
            <ol className="pipe" id="pipe">
              {['Intake', 'Inspect', 'Extract', 'Recover'].map((s, k) => (
                <li key={s} data-k={k}>{s}</li>
              ))}
            </ol>
          </div>
          <div className="story-steps">
            <article className="chap" data-k="0">
              <h3>Find where the time actually goes</h3>
              <p>
                Large documents arrived as text PDFs, scans and mixtures of both. The old path rendered every page to an
                image, even when usable text was already there, so time and memory grew with every page.
              </p>
            </article>
            <article className="chap" data-k="1">
              <h3>Inspect before rendering</h3>
              <p>
                A light inspection step picks the extraction strategy per page. Text-first pages skip image conversion
                entirely, which is where most of the time and the 5.5 GB of memory went.
              </p>
            </article>
            <article className="chap" data-k="2">
              <h3>Use OCR only where it pays</h3>
              <p>
                Scanned and mixed pages still get OCR, so nothing is lost. Every strategy returns the same output
                contract, so downstream code never knows which path found a value.
              </p>
            </article>
            <article className="chap" data-k="3">
              <h3>Make recovery part of the design</h3>
              <p>
                Each stage records progress, so a Celery worker resumes from a known boundary and retries a narrow unit
                of work. Cleanup is safe to repeat, because interrupted cleanup is a production case too.
              </p>
              <Link className="more" href="/projects/healthcare-document-ingestion">
                Read the full case study
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="exp band" id="experience" aria-labelledby="exp-h">
        <h2 className="h2 reveal" id="exp-h">Experience</h2>
        <ol className="timeline" id="timeline">
          {jobs.map((j) => (
            <li key={j.co} className="job">
              <div>
                <h3>{j.co}</h3>
                <p className="role">{j.role}</p>
                <p className="when">{j.when} · {j.where}</p>
              </div>
              <ul>
                {j.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="edu reveal">
          B.Tech in Computer Science, Gyan Ganga College of Technology, 2019 to 2023, CGPA 9.05 (top 5%). 500+ LeetCode
          problems. <Link className="more" href="/work-experience">Full work history</Link>
        </p>
      </section>

      <section className="writing band" id="writing" aria-labelledby="writing-h">
        <h2 className="h2 reveal" id="writing-h">Writing</h2>
        <ul className="posts">
          <li className="reveal">
            <Link href="/blog/per-pr-ephemeral-databases">
              <span className="tags">Postgres · CI/CD</span>
              <h3>Give every pull request its own Postgres database</h3>
              <p>Create, migrate, seed and tear down a database per PR, so schema changes are safe to merge.</p>
              <Diag />
            </Link>
          </li>
          <li className="reveal">
            <Link href="/blog/idempotent-webhook-pipeline">
              <span className="tags">Distributed systems · AWS</span>
              <h3>Idempotency keys and dead-letter queues: a webhook pipeline that loses zero events</h3>
              <p>Acknowledge fast, buffer in a queue, dedupe with keys and quarantine poison messages.</p>
              <Diag />
            </Link>
          </li>
        </ul>
      </section>

      <section className="contact band" id="contact" aria-labelledby="contact-h">
        <h2 className="big-h reveal" id="contact-h">Got a system that has to work in production?</h2>
        <p className="reveal">I&apos;m happy to talk about backend architecture, cloud infrastructure and hard reliability problems.</p>
        <div className="ctas reveal">
          <button className="btn primary magnetic copy" type="button" data-copy={EMAIL}>
            <span>{EMAIL}</span>
          </button>
          <Link className="btn ghost" href="/contact">Message me</Link>
          <a className="btn ghost" href="https://www.linkedin.com/in/shashankjain7125/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn ghost" href="https://github.com/Jainshashank7125" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn ghost" href="https://x.com/Jainshashank7" target="_blank" rel="noopener noreferrer">X</a>
        </div>
      </section>

      <footer className="foot band">
        <p>Designed and built by Shashank Jain · 2026</p>
        <a href="#top">Back to top</a>
      </footer>

      <dialog className="detail" id="detail" aria-labelledby="dTitle">
        <div className="detail-in" id="detailIn">
          <button className="close" id="dClose" type="button" aria-label="Close">
            ×
          </button>
          <p className="d-kicker" id="dKicker" />
          <h3 id="dTitle" />
          <p id="dBody" />
          <ul id="dList" />
          <p className="d-stack" id="dStack" />
          <a className="more" id="dLink" href="#work" hidden>
            Read the case study
          </a>
        </div>
      </dialog>

      <dialog className="cmd" id="cmd" aria-label="Jump to a section">
        <input id="cmdInput" type="text" placeholder="Type a section or action" autoComplete="off" aria-controls="cmdList" />
        <ul id="cmdList" role="listbox" />
      </dialog>

      <div className="toast" id="toast" role="status" aria-live="polite" />
      <div className="cursor" id="cursor" aria-hidden="true" />
    </div>
  );
}
