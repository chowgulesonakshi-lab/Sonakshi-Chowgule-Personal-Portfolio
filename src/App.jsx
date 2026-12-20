import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Menu, X,
  Code2, Database, Layers3, Sparkles, Terminal, ExternalLink
} from 'lucide-react'
import { projects, skills } from './data/portfolio'

const ease = [0.22, 1, 0.36, 1]
const nav = [
  ['About', '#about'], ['Work', '#work'], ['Skills', '#skills'], ['Contact', '#contact'],
]

function Reveal({ children, className = '', delay = 0, style }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

function ProjectVisual({ kind, number }) {
  return (
    <div className={`project-visual visual-${kind}`} aria-hidden="true">
      <div className="visual-grid" />
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-core">
        {kind === 'finance' ? <Database /> : kind === 'sentinel' ? <Terminal /> : <Layers3 />}
      </div>
      <span className="visual-index">CASE / {number}</span>
      <span className="visual-caption">{kind === 'finance' ? 'PERSONAL FINANCE' : kind === 'sentinel' ? 'API OBSERVABILITY' : 'DOCUMENT SYSTEMS'}</span>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [filter, setFilter] = useState('ALL')
  const [spaceTilt, setSpaceTilt] = useState({ x: 0, y: 0 })
  const [spaceMode, setSpaceMode] = useState(0)
  const visibleProjects = filter === 'ALL' ? projects : projects.filter(p => p.category === filter)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  

  useEffect(() => {
    const onScroll = () => {
      let current = 'home'
      for (const id of ['home', 'about', 'work', 'skills', 'contact']) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.38) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <motion.header className="site-header" initial={reduce ? false : { y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .65, ease }}>
        <a className="brand" href="#home" aria-label="Sonakshi Chowgule home"><span className="brand-mark">SC</span><span>SONAKSHI CHOWGULE</span></a>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={href} className={active === href.slice(1) ? 'nav-active' : ''} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">LET'S TALK <ArrowUpRight size={14} /></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </motion.header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <Reveal className="eyebrow"><span className="status-dot" /> BACKEND · SOFTWARE · FULL-STACK · DEVOPS <span className="eyebrow-line" /></Reveal>
            <Reveal delay={.08}>
              <h1>Building the<br /><em>logic behind</em><br />what matters<span className="hero-period">.</span></h1>
            </Reveal>
            <Reveal delay={.16}>
              <p className="hero-description">I'm Sonakshi — a computer science student exploring backend engineering, full-stack products, cloud infrastructure, and the systems that bring software to life.</p>
            </Reveal>
            <Reveal delay={.24} className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17} /></a>
              <a className="text-link" href="https://github.com/chowgulesonakshi-lab" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15} /></a>
            </Reveal>
            <Reveal delay={.3} className="hero-meta">
              <span>PUNE, INDIA</span><span className="meta-divider" /><span>MIT-WPU · B.TECH CSE</span><span className="meta-divider" /><span>CLASS OF 2028</span>
            </Reveal>
          </div>
          <Reveal className="hero-art hero-artwork impossible-space" delay={.18}>
            <div className="space-topline"><span><i /> STUDY / 001</span><span>AN EXERCISE IN PERSPECTIVE</span></div>
            <div
              className={`impossible-scene scene-mode-${spaceMode}`}
              style={{ '--space-x': `${spaceTilt.x}deg`, '--space-y': `${spaceTilt.y}deg` }}
              onPointerMove={event => {
                if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
                const rect = event.currentTarget.getBoundingClientRect()
                const x = (event.clientX - rect.left) / rect.width - .5
                const y = (event.clientY - rect.top) / rect.height - .5
                setSpaceTilt({ x: y * -9, y: x * 11 })
              }}
              onPointerLeave={() => setSpaceTilt({ x: 0, y: 0 })}
              aria-label="Interactive impossible architecture. Select a perspective to transform the structure."
            >
              <div className="space-horizon" />
              <div className="space-floor" />
              <div className="space-architecture" aria-hidden="true">
                <div className="arch-shadow" />
                <div className="arch-platform platform-back" />
                <div className="arch-platform platform-mid" />
                <div className="arch-platform platform-front" />
                <div className="arch-stair stair-left"><i /><i /><i /><i /><i /><i /></div>
                <div className="arch-stair stair-right"><i /><i /><i /><i /><i /><i /></div>
                <div className="arch-stair stair-rise"><i /><i /><i /><i /><i /></div>
                <div className="arch-pillar pillar-one" />
                <div className="arch-pillar pillar-two" />
                <div className="arch-pillar pillar-three" />
                <div className="arch-light light-one" />
                <div className="arch-light light-two" />
              </div>
              <button className="space-hotspot hotspot-one" onClick={() => setSpaceMode(0)} aria-label="View the first perspective"><span>01</span></button>
              <button className="space-hotspot hotspot-two" onClick={() => setSpaceMode(1)} aria-label="View the second perspective"><span>02</span></button>
              <button className="space-hotspot hotspot-three" onClick={() => setSpaceMode(2)} aria-label="View the third perspective"><span>03</span></button>
              <div className="space-side-note">FORM / LIGHT / DEPTH</div>
              <div className="space-caption"><span>FIG. 0{spaceMode + 1}</span><strong>{['A DIFFERENT WAY THROUGH', 'THE SHAPE OF A SYSTEM', 'PERSPECTIVE IS RELATIVE'][spaceMode]}</strong></div>
            </div>
            <div className="space-foot"><span>MOVE TO EXPLORE</span><span>SELECT A POINT TO SHIFT THE VIEW <b>↗</b></span></div>
          </Reveal>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></a>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-inner">
            <span className="section-index">01 — A LITTLE ABOUT ME</span>
            <p>Good software is more than code. It is <em>clarity, reliability, and care</em> — from the first API contract to the last interaction.</p>
          </div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-heading">
            <span className="section-index">01 / PROFILE</span>
            <span className="heading-rule" />
            <span className="section-aside">THE PERSON BEHIND THE BUILDS</span>
          </div>
          <div className="about-grid">
            <Reveal><h2>Curious mind.<br /><em>Engineering mindset.</em></h2></Reveal>
            <Reveal delay={.1} className="about-copy">
              <p className="about-lead">I'm pursuing a B.Tech in Computer Science at MIT World Peace University, where I enjoy turning complex ideas into practical software.</p>
              <p>My interests span backend and full-stack development, software engineering, and DevOps: designing APIs, modelling data, building service logic, and understanding how applications are deployed, monitored, and maintained.</p>
              <p>I learn by building, testing, debugging, and improving — with a focus on writing software that is understandable as well as useful.</p>
              <a className="inline-link" href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/" target="_blank" rel="noreferrer">More about my journey <ArrowUpRight size={15} /></a>
            </Reveal>
          </div>
          <div className="facts-row">
            <div><span>EDUCATION</span><strong>B.Tech · Computer Science</strong><small>MIT World Peace University, Pune</small></div>
            <div><span>ACADEMIC SCORE</span><strong>9.05 / 10</strong><small>Current CGPA</small></div>
            <div><span>GRADUATION</span><strong>2028</strong><small>Third year · Sixth semester</small></div>
            <div><span>FOCUS</span><strong>Backend · Software · DevOps</strong><small>APIs · Cloud · Systems</small></div>
          </div>
          <div className="recognition">
            <div className="recognition-label"><Sparkles size={16} /> RECOGNITION</div>
            <div><strong>1st Place</strong><span>CraftVerse 2.0 · National Open Track</span></div>
            <div><strong>2nd Runner-up</strong><span>IEEE Workathon · 2026</span></div>
          </div>
        </section>

        <section className="work section-block" id="work">
          <div className="section-wrap">
            <div className="section-heading"><span className="section-index">02 / SELECTED WORK</span><span className="heading-rule" /><span className="section-aside">THOUGHT THROUGH. BUILT HANDS-ON.</span></div>
            <div className="work-heading"><Reveal><h2>Projects with<br /><em>a point of view.</em></h2></Reveal><Reveal delay={.1}><p>Each build is an opportunity to work through a real problem — from data and service design to the details that make a product usable.</p></Reveal></div>
            <div className="project-filters" role="group" aria-label="Filter projects">{['ALL', 'PRODUCT', 'BACKEND', 'INFRA'].map(f => <button key={f} className={filter === f ? 'filter-active' : ''} onClick={() => setFilter(f)} aria-pressed={filter === f}>{f}<span>{f === 'ALL' ? projects.length : projects.filter(p => p.category === f).length}</span></button>)}</div>
            <div className="project-list">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((p, i) => <motion.article className="project-card" key={p.number} layout initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .5, ease }}>
                  <ProjectVisual kind={p.kind} number={p.number} />
                  <div className="project-content">
                    <div className="project-top"><span>{p.eyebrow}</span><span>0{i + 1} / 03</span></div>
                    <h3>{p.name}</h3><p className="project-summary">{p.summary}</p><p className="project-story">{p.story}</p>
                    <div className="project-details">{p.facts.map(f => <div key={f.label}><small>{f.label}</small><strong>{f.value}</strong></div>)}</div>
                    <ul className="project-features">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
                    {p.caveat && <p className="build-note"><strong>Current scope:</strong> {p.caveat}</p>}
                    <div className="tech-list">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
                    <div className="project-actions"><a className="button button-dark" href={p.href} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ArrowUpRight size={14} /></a>{p.live && <a className="inline-link" href={p.live} target="_blank" rel="noreferrer">Live project <ExternalLink size={14} /></a>}</div>
                  </div>
                </motion.article>)}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <div className="section-heading"><span className="section-index">03 / TOOLKIT</span><span className="heading-rule" /><span className="section-aside">TOOLS I BUILD WITH</span></div>
          <div className="skills-heading"><Reveal><h2>Strong foundations.<br /><em>Always learning.</em></h2></Reveal><Reveal delay={.1}><p>I value fundamentals first, then choose tools that fit the problem. My current toolkit spans backend development, modern interfaces, databases, and the foundations of cloud and DevOps workflows.</p></Reveal></div>
          <div className="skill-groups">{skills.map((group, i) => { const Icon = group.icon; return <Reveal className="skill-group" key={group.title} delay={i * .08}><div className="skill-group-top"><Icon size={20} /><span>0{i + 1}</span></div><h3>{group.title}</h3><small>{group.sub}</small><div className="skill-chips">{group.items.map(item => <span key={item}>{item}</span>)}</div></Reveal> })}</div>
          <div className="learning-note"><Code2 size={17} /><span><strong>Current approach</strong> — strengthen core CS, write maintainable code, test assumptions, and keep shipping projects.</span></div>
        </section>

        <section className="contact section-block" id="contact">
          <div className="section-wrap">
            <div className="section-heading"><span className="section-index">04 / CONTACT</span><span className="heading-rule" /><span className="section-aside">OPEN TO THE RIGHT CHALLENGE</span></div>
            <div className="contact-grid"><Reveal><span className="contact-kicker">HAVE A PROBLEM WORTH SOLVING?</span><h2>Let's build<br /><em>something useful.</em></h2></Reveal><Reveal delay={.12} className="contact-copy"><p>I'm looking for opportunities across backend, software, full-stack, and DevOps-oriented engineering — to contribute to thoughtful teams and build reliable software.</p><a className="button button-primary" href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a><a className="contact-github" href="https://github.com/chowgulesonakshi-lab" target="_blank" rel="noreferrer"><Github size={16} /> Explore GitHub <ArrowUpRight size={14} /></a></Reveal></div>
            <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">SC</span><span>SONAKSHI CHOWGULE</span></a><span>DESIGNED WITH INTENT · BUILT WITH CURIOSITY</span><a href="#home">BACK TO TOP ↑</a><small>© 2026</small></footer>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
