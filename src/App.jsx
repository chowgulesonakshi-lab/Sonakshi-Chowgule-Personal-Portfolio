import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Menu, X,
  Code2, Database, Layers3, Sparkles, Terminal, ExternalLink, Sun, Moon, Mail
} from 'lucide-react'
import { projects, skills } from './data/portfolio'

const ease = [0.22, 1, 0.36, 1]
const nav = [
  ['About', '#about'], ['Achievements', '#achievements'], ['Work', '#work'], ['Skills', '#skills'], ['Contact', '#contact'],
]

const ieeePhotos = [
  { src: '/ieee-workathon-team-presentation.jpg', alt: 'EDAS team introducing the Smart City Research and Innovation Workathon project' },
  { src: '/ieee-workathon-architecture.jpg', alt: 'Explaining the EDAS Vision Lab system architecture and technology' },
  { src: '/ieee-workathon-demo.jpg', alt: 'Presenting the EDAS Vision Lab live dashboard and observation results' },
  { src: '/ieee-workathon.png', alt: 'IEEE Workathon team and faculty recognition photo' },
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
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')
  const [active, setActive] = useState('home')
  const [filter, setFilter] = useState('ALL')
  const visibleProjects = filter === 'ALL' ? projects : projects.filter(p => p.category === filter)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])


  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    const cursor = document.createElement('div')
    cursor.className = 'orbital-cursor'
    cursor.setAttribute('aria-hidden', 'true')
    cursor.innerHTML = '<span class="cursor-trail cursor-trail-a"></span><span class="cursor-trail cursor-trail-b"></span><span class="cursor-orbit"></span><span class="cursor-core"></span>'
    document.body.appendChild(cursor)

    const orbit = cursor.querySelector('.cursor-orbit')
    const core = cursor.querySelector('.cursor-core')
    const trailA = cursor.querySelector('.cursor-trail-a')
    const trailB = cursor.querySelector('.cursor-trail-b')
    const move = event => {
      const point = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`
      orbit.style.transform = point
      core.style.transform = point
      trailA.style.transform = point
      trailB.style.transform = point
      cursor.classList.add('cursor-visible')
      cursor.classList.toggle('cursor-over-link', Boolean(event.target.closest('a, button, [role="button"], input, textarea, select, label')))
    }
    const leave = () => cursor.classList.remove('cursor-visible')
    const down = () => cursor.classList.add('cursor-pressed')
    const up = () => cursor.classList.remove('cursor-pressed')

    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    window.addEventListener('blur', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      cursor.remove()
    }
  }, [])

  useEffect(() => {
    const zone = document.querySelector('.spotlight-zone')
    if (!zone || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const moveSpotlight = event => {
      const bounds = zone.getBoundingClientRect()
      zone.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
      zone.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
      zone.classList.add('spotlight-active')
    }
    const clearSpotlight = () => zone.classList.remove('spotlight-active')

    zone.addEventListener('pointermove', moveSpotlight)
    zone.addEventListener('pointerleave', clearSpotlight)
    return () => {
      zone.removeEventListener('pointermove', moveSpotlight)
      zone.removeEventListener('pointerleave', clearSpotlight)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      let current = 'home'
      for (const id of ['home', 'about', 'achievements', 'work', 'skills', 'contact']) {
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
        <div className="header-tools">
          <button className="theme-toggle" type="button" onClick={() => setTheme(value => value === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'warm light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'warm light' : 'dark'} theme`}>
            <span className="theme-toggle-track"><span className="theme-toggle-thumb">{theme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}</span></span>
            <span className="theme-toggle-label">{theme === 'dark' ? 'DARK' : 'WARM'}</span>
          </button>
          <a className="header-cta" href="#contact">LET'S TALK <ArrowUpRight size={14} /></a>
        </div>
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
          <Reveal className="hero-art">
            <div className="hero-photo-composition spotlight-zone">
              <img
                src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85"
                alt="Sculptural modern architecture with dramatic light and shadow"
                className="hero-photo"
                fetchPriority="high"
              />
              <div className="hero-photo-shade" />
              <span className="photo-index">FIELD NOTE / 001</span>
              <span className="photo-caption">FORM FOLLOWS FUNCTION <i>↗</i></span>
              <span className="photo-coordinate">18°31' N · 73°51' E</span>
            </div>
          </Reveal>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></a>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-inner">
            <span className="section-index">01 — A LITTLE ABOUT ME</span>
            <p>“I like understanding what happens beneath the surface. Not just making things work, but knowing why they work, where they can fail, and how to engineer them better. I’m here to learn, question, and build.”</p>
          </div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-heading">
            <span className="section-index">01 / PROFILE</span>
            <span className="heading-rule" />
            <span className="section-aside">THE PERSON BEHIND THE BUILDS</span>
          </div>
          <div className="about-grid">
            <Reveal><h2>A mind for systems.<br /><em>An eye for the details.</em></h2></Reveal>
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

        <section className="achievements section-block" id="achievements">
          <div className="section-wrap">
            <div className="section-heading"><span className="section-index">02 / ACHIEVEMENTS</span><span className="heading-rule" /><span className="section-aside">MILESTONES THAT MATTER</span></div>
            <div className="achievements-heading">
              <Reveal><h2>Built on curiosity.<br /><em>Driven by collaboration.</em></h2></Reveal>
              <Reveal delay={.1}><p>From a national hackathon win to an IEEE Workathon podium finish, these moments mark the teams and experiences behind the work.</p></Reveal>
            </div>
            <div className="achievement-grid">
              <Reveal className="achievement-card achievement-winner">
                <a className="achievement-image achievement-image-tall" href="/craftverse-winner.png" target="_blank" rel="noreferrer" aria-label="Open CraftVerse 2026 winning certificate photo">
                  <img src="/craftverse-winner.png" alt="Holding the CraftVerse 2026 winner certificate for Team Neutron" loading="lazy" />
                  <span className="achievement-image-tag">01 / THE WIN</span>
                </a>
                <div className="achievement-caption">
                  <span className="achievement-kicker">CRAFTVERSE 2026 · NATIONAL OPEN TRACK</span>
                  <h3>First place. Team Neutron.</h3>
                  <p>Won the national open track at CraftVerse 2026 with a team-built solution, recognised with a ₹25,000 prize.</p>
                </div>
              </Reveal>
              <Reveal className="achievement-card achievement-team" delay={.12}>
                <div className="achievement-carousel" aria-label="IEEE Workathon presentation and team photo gallery">
                  <div className="achievement-carousel-track">
                    {[0, 1].map(copy => ieeePhotos.map((photo, index) => (
                      <a
                        className="achievement-carousel-slide"
                        href={photo.src}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open IEEE Workathon photo ${index + 1}`}
                        key={`${copy}-${photo.src}`}
                        tabIndex={copy === 0 ? 0 : -1}
                        aria-hidden={copy === 1 ? 'true' : undefined}
                      >
                        <img src={photo.src} alt={copy === 0 ? photo.alt : ''} loading="lazy" />
                        {copy === 0 && <span className="achievement-image-tag">0{index + 1} / IEEE WORKATHON</span>}
                      </a>
                    )))}
                  </div>
                </div>
                <div className="achievement-caption">
                  <span className="achievement-kicker">IEEE WORKATHON 2026 · TEAM RECOGNITION</span>
                  <h3>Second runner-up. Shared effort.</h3>
                  <p>Recognised as second runner-up at IEEE Workathon, alongside teammates and mentors.</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="work section-block" id="work">
          <div className="section-wrap">
            <div className="section-heading"><span className="section-index">03 / SELECTED WORK</span><span className="heading-rule" /><span className="section-aside">THOUGHT THROUGH. BUILT HANDS-ON.</span></div>
            <div className="work-heading"><Reveal><h2>Built to solve.<br /><em>Designed to matter.</em></h2></Reveal><Reveal delay={.1}><p>Each build is an opportunity to work through a real problem — from data and service design to the details that make a product usable.</p></Reveal></div>
            <div className="project-filters" role="group" aria-label="Filter projects">{['ALL', 'PRODUCT', 'BACKEND', 'INFRA'].map(f => <button key={f} className={filter === f ? 'filter-active' : ''} onClick={() => setFilter(f)} aria-pressed={filter === f}>{f}<span>{f === 'ALL' ? projects.length : projects.filter(p => p.category === f).length}</span></button>)}</div>
            <div className="project-list">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((p, i) => <motion.article className="project-card" key={p.number} layout initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .5, ease }}>
                  {p.kind === 'sentinel' ? <a className="project-visual visual-sentinel sentinel-featured" href="/Sentinel.png" target="_blank" rel="noreferrer" aria-label="Open main Sentinel API screenshot"><img src="/Sentinel.png" alt="Sentinel API main application screenshot" loading="lazy" /><span className="visual-index">CASE / {p.number}</span><span className="visual-caption">SENTINEL API · MAIN VIEW ↗</span></a> : <ProjectVisual kind={p.kind} number={p.number} />}
                  <div className="project-content">
                    <div className="project-top"><span>{p.eyebrow}</span><span>0{i + 1} / 03</span></div>
                    <h3>{p.name}</h3><p className="project-summary">{p.summary}</p><p className="project-story">{p.story}</p>
                    {p.kind === 'sentinel' && <div className="sentinel-gallery" aria-label="Additional Sentinel API screenshots">
                      <a href="/Sentinel_Dashboard.png" target="_blank" rel="noreferrer"><img src="/Sentinel_Dashboard.png" alt="Sentinel API dashboard screenshot" loading="lazy" /><span>01 / DASHBOARD</span></a>
                      <a href="/Sentinel_Endpoints.png" target="_blank" rel="noreferrer"><img src="/Sentinel_Endpoints.png" alt="Sentinel API endpoints screenshot" loading="lazy" /><span>02 / ENDPOINTS</span></a>
                      <a href="/Sentinel_Alerts.png" target="_blank" rel="noreferrer"><img src="/Sentinel_Alerts.png" alt="Sentinel API alerts and incidents screenshot" loading="lazy" /><span>03 / ALERTS</span></a>
                    </div>}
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
          <div className="section-heading"><span className="section-index">04 / TOOLKIT</span><span className="heading-rule" /><span className="section-aside">TOOLS I BUILD WITH</span></div>
          <div className="skills-heading"><Reveal><h2>Understand the why.<br /><em>Get better at the how.</em></h2></Reveal><Reveal delay={.1}><p>I value fundamentals first, then choose tools that fit the problem. My current toolkit spans backend development, modern interfaces, databases, and the foundations of cloud and DevOps workflows.</p></Reveal></div>
          <Reveal className="visual-triptych">
            <figure className="visual-tile tile-wide">
              <img src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=82" alt="Geometric architectural structure seen from below" loading="lazy" />
              <figcaption><span>01 / STRUCTURE</span><b>Think in systems.</b></figcaption>
            </figure>
            <figure className="visual-tile">
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=82" alt="A focused software development workspace" loading="lazy" />
              <figcaption><span>02 / PROCESS</span><b>Make it work.</b></figcaption>
            </figure>
            <figure className="visual-tile">
              <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=82" alt="Detailed electronic circuit board components" loading="lazy" />
              <figcaption><span>03 / DETAIL</span><b>Know the layers.</b></figcaption>
            </figure>
          </Reveal>
          <div className="skill-groups">{skills.map((group, i) => { const Icon = group.icon; return <Reveal className="skill-group" key={group.title} delay={i * .08}><div className="skill-group-top"><Icon size={20} /><span>0{i + 1}</span></div><h3>{group.title}</h3><small>{group.sub}</small><div className="skill-chips">{group.items.map(item => <span key={item}>{item}</span>)}</div></Reveal> })}</div>
          <div className="learning-note"><Code2 size={17} /><span><strong>Current approach</strong> — strengthen core CS, write maintainable code, test assumptions, and keep shipping projects.</span></div>
        </section>

        <section className="contact section-block" id="contact">
          <div className="section-wrap">
            <div className="section-heading"><span className="section-index">05 / CONTACT</span><span className="heading-rule" /><span className="section-aside">OPEN TO THE RIGHT CHALLENGE</span></div>
            <div className="contact-grid"><Reveal><span className="contact-kicker">HAVE A PROBLEM WORTH SOLVING?</span><h2>Have an idea?<br /><em>Let's engineer it.</em></h2></Reveal><Reveal delay={.12} className="contact-copy"><p>I'm looking for opportunities across backend, software, full-stack, and DevOps-oriented engineering — to contribute to thoughtful teams and build reliable software.</p><div className="contact-actions"><a className="button button-primary" href="mailto:chowgulesonakshi@outlook.com?subject=Hello%20Sonakshi" aria-label="Email Sonakshi at chowgulesonakshi@outlook.com"><Mail size={16} /> Email me <ArrowUpRight size={16} /></a><a className="contact-link" href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a><a className="contact-link" href="https://github.com/chowgulesonakshi-lab" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a></div></Reveal></div>
            <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">SC</span><span>SONAKSHI CHOWGULE</span></a><span>BUILT WITH PURPOSE · IMPROVED WITH EVERY ITERATION</span><a href="#home">BACK TO TOP ↑</a><small>© 2026</small></footer>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
