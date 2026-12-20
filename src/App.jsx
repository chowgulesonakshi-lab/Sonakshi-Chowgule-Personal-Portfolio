import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  Github,
  Linkedin,
  Menu,
  MoveUpRight,
  X,
} from 'lucide-react'
import ContinuousWorld from './components/ContinuousWorld'
import JourneyRail from './components/JourneyRail'
import ProjectArtwork from './components/ProjectArtwork'
import { approachSteps, projects, skillNotes, skills } from './data/portfolio'

const easeCurve = [0.22, 1, 0.36, 1]

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={reduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.78, delay, ease: easeCurve }}
    >
      {children}
    </motion.div>
  )
}

function ChapterHeading({ numeral, place, children }) {
  return (
    <div className="chapter-label">
      <span className="chapter-numeral">{numeral}</span>
      <span className="chapter-place">{place}</span>
      <i aria-hidden="true" />
      <span className="chapter-tag">{children}</span>
    </div>
  )
}

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Projects' },
  { href: '#toolkit', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [projectFilter, setProjectFilter] = useState('ALL')
  const [activeSkill, setActiveSkill] = useState('FastAPI')
  const aboutRef = useRef(null)
  const projectsRef = useRef(null)
  const skillsRef = useRef(null)
  const contactRef = useRef(null)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48)
      const ids = ['home', 'about', 'work', 'approach', 'toolkit', 'contact']
      let current = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          current = id
        }
      }
      setActiveSection(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const visibleProjects =
    projectFilter === 'ALL'
      ? projects
      : projects.filter((p) => p.category === projectFilter)

  const close = () => setMenuOpen(false)

  return (
    <div className="world-shell">
      {/* Persistent Continuous Scroll-Driven Landscape */}
      <ContinuousWorld sectionRefs={{ about: aboutRef, projects: projectsRef, skills: skillsRef, contact: contactRef }} />

      {/* Hairline Journey Scroll Progress */}
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      {/* Subtle Side Chapter Navigation Rail */}
      <JourneyRail activeSection={activeSection} />

      {/* Minimal Header */}
      <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <a className="wordmark" href="#home" onClick={close}>
          sonakshi<span className="seal-dot" />
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary">
          {navItems.map((item) => {
            const id = item.href.slice(1)
            const isActive =
              activeSection === id || (id === 'work' && activeSection === 'approach')
            return (
              <a
                key={item.href}
                href={item.href}
                className={isActive ? 'active' : ''}
                onClick={close}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main className="journey-content">
        {/* I. HERO — Moonlit Mountain Valley */}
        <section className="chapter chapter-hero" id="home">
          <div className="hero-inner">
            <Reveal className="hero-eyebrow">
              <span className="seal-mark" aria-hidden="true" />
              <span>CHAPTER I · MOONLIT VALLEY · PUNE, INDIA</span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="hero-title">
                <span className="hero-name">SONAKSHI CHOWGULE</span>
                <span className="hero-headline">I build</span>
                <span className="hero-headline hero-italic">
                  with intent<span className="crimson-period">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16} className="hero-footer-row">
              <p className="hero-lead">
                Computer science student drawn to backend engineering, thoughtful APIs, and software built to endure beyond the demo.
              </p>
              <div className="hero-actions">
                <a href="#work" className="btn-ink">
                  <span>Enter the work</span>
                  <ArrowDown size={14} />
                </a>
                <a
                  href="https://github.com/chowgulesonakshi-lab"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-quiet"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="hero-scroll-hint" aria-hidden="true">
            <span>BEGIN THE JOURNEY</span>
            <i />
          </div>
        </section>

        {/* II. ABOUT — Dense Bamboo Forest */}
        <section ref={aboutRef} className="chapter chapter-about" id="about">
          <ChapterHeading numeral="II" place="BAMBOO GROVE">
            ABOUT
          </ChapterHeading>

          <Reveal className="about-layout">
            <div className="about-left">
              <h2 className="chapter-title">
                Curious by nature.
                <br />
                <em>Serious about the craft.</em>
              </h2>
              <dl className="about-ledger">
                <div>
                  <dt>DISCIPLINE</dt>
                  <dd>Computer Science Engineering</dd>
                </div>
                <div>
                  <dt>INSTITUTION</dt>
                  <dd>MIT World Peace University, Pune</dd>
                </div>
                <div>
                  <dt>GRADUATION</dt>
                  <dd>2028 · Open to Software / Backend Roles</dd>
                </div>
              </dl>
            </div>

            <div className="about-prose">
              <p className="prose-lead">
                Between quiet study and hands-on building, my strongest pull is towards backend and systems development.
              </p>
              <p>
                Designing clean APIs, shaping relational data models, tracing how services fail, and making the whole thing dependable — that is where I like to spend my focus.
              </p>
              <p>
                Each project in this portfolio represents a new problem untangled in public, built step by step to understand how real software holds together.
              </p>
              <p className="prose-signature">
                Still curious, always building.
                <span className="crimson-glyph" aria-hidden="true"> — ✳</span>
              </p>
            </div>
          </Reveal>
        </section>

        {/* III. PROJECTS — Ancient Japanese Fortress / Temple */}
        <section ref={projectsRef} className="chapter chapter-projects" id="work">
          <ChapterHeading numeral="III" place="ANCIENT FORTRESS">
            SELECTED WORK
          </ChapterHeading>

          <div className="chapter-head-split">
            <h2 className="chapter-title">
              Selected work.
              <br />
              <em>Built with intent.</em>
            </h2>
            <p className="chapter-note">
              Not merely a catalogue of stacks —
              <br />
              the problems, architecture, and trade-offs
              <br />
              behind every build.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects">
            {['ALL', 'PRODUCT', 'BACKEND', 'INFRA'].map((filter) => {
              const count =
                filter === 'ALL'
                  ? projects.length
                  : projects.filter((p) => p.category === filter).length
              return (
                <button
                  key={filter}
                  type="button"
                  className={projectFilter === filter ? 'active' : ''}
                  onClick={() => setProjectFilter(filter)}
                  aria-pressed={projectFilter === filter}
                >
                  {filter}
                  <span>{count}</span>
                </button>
              )
            })}
          </div>

          <div className="project-stream">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((p, i) => (
                <motion.article
                  layout
                  key={p.number}
                  className="project-entry"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.55, delay: i * 0.05, ease: easeCurve }}
                >
                  <div className="project-entry-head">
                    <span className="project-num">{p.number}</span>
                    <span className="project-eyebrow">{p.eyebrow}</span>
                    <span className="project-case">ARCHIVE — 0{i + 1}</span>
                  </div>

                  <div className="project-entry-grid">
                    <ProjectArtwork project={p} />

                    <div className="project-entry-body">
                      <h3>{p.name}</h3>
                      <p className="project-summary">{p.summary}</p>
                      <p className="project-story">{p.story}</p>

                      <div className="project-meta-row">
                        {p.facts.map((f) => (
                          <div key={f.label}>
                            <small>{f.label}</small>
                            <b>{f.value}</b>
                          </div>
                        ))}
                      </div>

                      <ul className="project-features">
                        {p.features.map((f) => (
                          <li key={f}>
                            <ChevronRight size={13} />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      {p.caveat && (
                        <p className="project-note-caveat">
                          <b>Build note</b> — {p.caveat}
                        </p>
                      )}

                      <div className="project-stack-line">
                        {p.stack.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>

                      <div className="project-links">
                        <a
                          className="btn-ink"
                          href={p.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Github size={15} />
                          <span>View source</span>
                          <ArrowUpRight size={14} />
                        </a>
                        {p.live && (
                          <a
                            className="link-underline"
                            href={p.live}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live deployment <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {/* Engineering Approach — Stone Terrace within the Fortress */}
          <div className="approach-band" id="approach">
            <div className="approach-head">
              <span className="approach-kicker">ON METHOD</span>
              <h3>
                Think deeply. <em>Build deliberately.</em>
              </h3>
            </div>
            <div className="approach-ledger">
              {approachSteps.map((step, i) => {
                const Icon = step.icon
                return (
                  <Reveal className="approach-step" key={step.number} delay={i * 0.06}>
                    <div className="approach-step-top">
                      <span>{step.number}</span>
                      <Icon size={18} />
                    </div>
                    <h4>{step.title}</h4>
                    <p>{step.copy}</p>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* IV. SKILLS — Elevated Mountain Ridge */}
        <section ref={skillsRef} className="chapter chapter-skills" id="toolkit">
          <ChapterHeading numeral="IV" place="MOUNTAIN RIDGE">
            TOOLKIT &amp; CRAFT
          </ChapterHeading>

          <div className="chapter-head-split">
            <h2 className="chapter-title">
              Tools in my
              <br />
              <em>everyday kit.</em>
            </h2>
            <p className="chapter-note">
              Above the fog, tools shift —
              <br />
              fundamentals and curiosity are
              <br />
              what stay constant.
            </p>
          </div>

          <div className="skills-columns">
            {skills.map((g, i) => {
              const Icon = g.icon
              return (
                <Reveal className="skill-column" key={g.title} delay={i * 0.08}>
                  <div className="skill-column-head">
                    <Icon size={18} />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{g.title}</h3>
                  <small>{g.sub}</small>
                  <div className="skill-list">
                    {g.items.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={activeSkill === item ? 'selected' : ''}
                        onClick={() => setActiveSkill(item)}
                        aria-pressed={activeSkill === item}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="skill-inscription" aria-live="polite">
            <span className="skill-inscription-tag">FIELD NOTE</span>
            <b>{activeSkill}</b>
            <p>{skillNotes[activeSkill]}</p>
          </div>
        </section>

        {/* V. CONTACT — Peaceful Open Mountain Clearing */}
        <section ref={contactRef} className="chapter chapter-contact" id="contact">
          <ChapterHeading numeral="V" place="OPEN CLEARING">
            CORRESPONDENCE
          </ChapterHeading>

          <Reveal className="contact-inner">
            <span className="contact-eyebrow">
              INTERNSHIPS · COLLABORATIONS · GOOD CONVERSATIONS
            </span>
            <h2 className="contact-title">
              Have a good
              <br />
              <em>problem to solve?</em>
            </h2>
            <p className="contact-copy">
              The path returns to the valley below. I’m looking for opportunities to contribute, learn from thoughtful engineering teams, and build software that genuinely helps.
            </p>
            <div className="contact-actions">
              <a
                className="btn-ink btn-crimson"
                href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/"
                target="_blank"
                rel="noreferrer"
              >
                <span>Connect on LinkedIn</span>
                <MoveUpRight size={16} />
              </a>
              <a
                className="link-underline"
                href="https://github.com/chowgulesonakshi-lab"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} />
                <span>Explore GitHub</span>
              </a>
            </div>
          </Reveal>

          <footer className="world-footer">
            <a className="wordmark" href="#home">
              sonakshi<span className="seal-dot" />
            </a>
            <div className="footer-links">
              <a href="https://github.com/chowgulesonakshi-lab" target="_blank" rel="noreferrer">
                <Github size={15} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
              <a href="#home">Return to the valley ↑</a>
            </div>
            <span className="footer-copy">© 2026</span>
          </footer>
        </section>
      </main>
    </div>
  )
}

export default App
