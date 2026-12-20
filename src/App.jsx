import React, { useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X, Sparkles,
  MoveUpRight, Activity, ShieldCheck, Cloud, Database, Layers3,
  Code2, GitBranch, Terminal, Workflow, Braces, Server, ChevronRight
} from 'lucide-react'

const projects = [
  {
    number: '01',
    name: 'KharchaKlick',
    eyebrow: 'PERSONAL FINANCE · PRODUCT BUILD',
    summary: 'A finance companion with a simple ambition: make the numbers behind everyday spending easier to understand, not just easier to record.',
    story: 'I’m building it as more than an expense form. The product brings transaction tracking together with useful context — from category insights and receipt capture to forecasting and an AI finance companion.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React', 'Tailwind'],
    href: 'https://github.com/chowgulesonakshi-lab/KharchaKlick',
    category: 'PRODUCT',
    tone: 'lavender',
    kind: 'finance',
    facts: [{label:'API',value:'FastAPI'}, {label:'DATA',value:'PostgreSQL'}, {label:'FOCUS',value:'Useful insights'}],
    features: ['Expense tracking & categories', 'Receipt OCR workflow', 'Forecasting and savings tools', 'AI finance chat']
  },
  {
    number: '02',
    name: 'Sentinel API',
    eyebrow: 'BACKEND SYSTEMS · API OBSERVABILITY',
    summary: 'An API monitoring platform that keeps checking endpoints, catches unhealthy behaviour and turns failures into visible incidents.',
    story: 'The backend runs scheduled endpoint checks, compares responses with expected status codes, tracks slow responses and exposes service health through a dashboard. Authentication is handled with Spring Security and JWT.',
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'React'],
    href: 'https://github.com/chowgulesonakshi-lab/Sentinel_API',
    live: 'https://sentinel-api-iota-mauve.vercel.app/',
    category: 'BACKEND',
    tone: 'mint',
    kind: 'sentinel',
    facts: [{label:'RUNTIME',value:'Java 21'}, {label:'SECURITY',value:'JWT'}, {label:'CHECKS',value:'Scheduled'}],
    features: ['JWT authentication', 'Scheduled endpoint health checks', 'Incident and dependency views', 'AI-assisted incident analysis']
  },
  {
    number: '03',
    name: 'CloudVault2',
    eyebrow: 'DOCUMENT MANAGEMENT · CONTAINERISATION',
    summary: 'A full-stack document manager built around a Flask REST API, PostgreSQL metadata and a React interface for working with files.',
    story: 'The project goes beyond CRUD: I wired the application into a container and deployment workflow with Docker, Kubernetes and Jenkins. The pipeline runs tests and a frontend build, builds and pushes an image, then applies Kubernetes manifests and checks rollout status.',
    stack: ['Python', 'Flask', 'React', 'PostgreSQL', 'Docker', 'Kubernetes', 'Jenkins'],
    href: 'https://github.com/chowgulesonakshi-lab/CloudVault2',
    category: 'INFRA',
    tone: 'blue',
    kind: 'cloud',
    facts: [{label:'API',value:'Flask'}, {label:'ORCHESTRATION',value:'Kubernetes'}, {label:'PIPELINE',value:'Jenkins'}],
    features: ['Upload, list, download & delete documents', 'PostgreSQL-backed document metadata', 'Docker Compose development setup', 'Kubernetes manifests & Jenkins pipeline'],
    caveat: 'Current build note: authentication and durable file-volume storage still need work; uploaded files use local filesystem storage.'
  }
]

const skills = [
  { title: 'Backend engineering', sub: 'LOGIC · APIS · SERVICES', icon: Braces, items: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Flask', 'REST APIs'] },
  { title: 'Data & persistence', sub: 'MODELLING · QUERIES', icon: Database, items: ['PostgreSQL', 'MySQL', 'SQLAlchemy', 'JPA / Hibernate'] },
  { title: 'Frontend & delivery', sub: 'INTERFACES · SHIPPING', icon: Layers3, items: ['React', 'JavaScript', 'HTML / CSS', 'Git & GitHub', 'Docker', 'AWS'] }
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : {opacity:0,y:22}} whileInView={reduce ? {} : {opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65,delay,ease:'easeOut'}} whileHover={{y:-3}}>{children}</motion.div>
}

function SectionLabel({ n, children }) {
  return <div className="section-label"><span>{n}</span><span>{children}</span><i/></div>
}

function ProjectArtwork({ project }) {
  if (project.kind === 'finance') return <div className="project-art finance-art">
    <div className="finance-window"><div className="window-bar"><span/><span/><span/><b>kharchaklick / overview</b></div><div className="finance-inner"><div className="finance-mini-label">THIS MONTH <span>↗</span></div><div className="art-amount">₹ 24,850<span>.00</span></div><div className="art-caption">a clearer picture of your money</div><div className="finance-chart">{[30,48,38,72,52,86,62,45,77,58,94,69].map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div><div className="finance-legend"><span><i/> SPENDING</span><span>↓ 12.4% <small>vs last month</small></span></div></div></div><div className="finance-stamp">spend<br/>with intent <b>✳</b></div><span className="art-index">FIG. 01 / MONEY, MADE CLEARER</span>
  </div>
  if (project.kind === 'sentinel') return <div className="project-art sentinel-art">
    <div className="sentinel-shell"><div className="terminal-head"><span/><span/><span/><b>sentinel / endpoint monitor</b></div><div className="sentinel-dashboard"><div className="sentinel-dash-head"><span>LIVE SERVICE OVERVIEW</span><b><i/> MONITORING</b></div><div className="sentinel-stats"><div><small>ENDPOINTS</small><strong>08</strong></div><div><small>HEALTHY</small><strong className="green">07</strong></div><div><small>INCIDENTS</small><strong className="amber">01</strong></div></div><div className="endpoint-row"><i/> api-gateway <b>200 OK</b><span>42 ms</span></div><div className="endpoint-row"><i/> auth-service <b>200 OK</b><span>36 ms</span></div><div className="endpoint-row issue"><i/> billing-api <b>INVESTIGATE</b><span>1.8 s</span></div><div className="sentinel-foot">SCHEDULED CHECKS · INCIDENT VISIBILITY</div></div></div><span className="art-index">FIG. 02 / HEALTH IS A HABIT</span>
  </div>
  return <div className="project-art cloudvault-art">
    <div className="cloud-orbit orbit-one"/><div className="cloud-orbit orbit-two"/><div className="cloud-symbol"><Cloud size={60} strokeWidth={1.2}/></div>
    <div className="vault-window"><div className="vault-window-top"><span>cloudvault2 / library</span><span>•••</span></div><div className="vault-title"><b>Documents</b><small>YOUR FILE SPACE</small></div><div className="vault-file"><i className="pdf">PDF</i><span><b>project-brief.pdf</b><small>2.4 MB · DOCUMENT</small></span><em>READY</em></div><div className="vault-file"><i className="doc">DOC</i><span><b>design-notes.docx</b><small>840 KB · DOCUMENT</small></span><em>READY</em></div><div className="vault-file"><i className="zip">ZIP</i><span><b>assets-bundle.zip</b><small>6.1 MB · ARCHIVE</small></span><em>READY</em></div><div className="vault-bottom"><span><i/> API CONNECTED</span><span>FLASK + POSTGRES</span></div></div><span className="art-index">FIG. 03 / FILES THROUGH THE STACK</span>
  </div>
}

function App() {
  const [menuOpen,setMenuOpen] = useState(false)
  const [projectFilter,setProjectFilter] = useState('ALL')
  const [activeSkill,setActiveSkill] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress,{stiffness:120,damping:25,restDelta:0.001})
  const visibleProjects = projectFilter === 'ALL' ? projects : projects.filter(p=>p.category===projectFilter)
  const close = () => setMenuOpen(false)
  return <main>
    <motion.div className="scroll-progress" style={{scaleX:progress}} />
    <nav className="nav"><a className="wordmark" href="#home" onClick={close}>sonakshi<span>.</span></a><div className={`nav-links ${menuOpen?'open':''}`}><a href="#about" onClick={close}>About</a><a href="#work" onClick={close}>Projects</a><a href="#approach" onClick={close}>Approach</a><a href="#toolkit" onClick={close}>Toolkit</a><a className="nav-contact" href="#contact" onClick={close}>Let's talk <ArrowUpRight size={14}/></a></div><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></nav>

    <section className="hero" id="home"><div className="hero-grid"/><div className="hero-meta"><span><i className="availability-dot"/> OPEN TO SOFTWARE / BACKEND OPPORTUNITIES</span><span>PUNE, INDIA · 2026</span></div><div className="hero-content"><Reveal><div className="hero-kicker"><Sparkles size={15}/> COMPUTER SCIENCE · SOFTWARE ENGINEERING</div></Reveal><Reveal delay={.08}><h1>Curiosity<br/>with a <span className="script-word">compiler<span className="scribble">✳</span></span><span className="period">.</span></h1></Reveal><Reveal delay={.16}><div className="hero-bottom"><p>I’m Sonakshi — I build backend systems and thoughtful interfaces, and I care about what happens beneath the pixels as much as what people see.</p><a href="#work" className="round-link" aria-label="Explore projects"><ArrowDown size={21}/></a></div></Reveal></div><div className="hero-side-note">DESIGN THE LOGIC · BUILD THE THING</div><div className="hero-index"><span>SC / ENGINEERING PORTFOLIO</span><span>01 — 04</span></div><div className="hero-orbit"><div className="orbit-ring"/><div className="orbit-core"><Code2 size={31}/></div><span className="orbit-tag">BUILD / 001</span></div></section>

    <section className="intro section-wrap" id="about"><SectionLabel n="01">THE PERSON BEHIND THE COMMITS</SectionLabel><Reveal className="intro-layout"><h2>Not just making<br/><span>things work.</span></h2><div className="intro-copy"><p className="intro-lead">I’m a Computer Science Engineering student at MIT World Peace University, Pune, graduating in 2028.</p><p>My strongest pull is towards backend and software development: designing APIs, working with data, understanding how services fit together, and making the whole thing dependable.</p><p>I learn by building. Each project gives me a new system to understand, a problem to untangle and a reason to get a little better at the craft.</p><div className="signature">still curious, always building <span>✳</span></div></div></Reveal><div className="intro-foot"><span>JAVA · PYTHON · SYSTEMS · PRODUCT THINKING</span><span>SC — 2026</span></div></section>

    <section className="work section-wrap" id="work"><SectionLabel n="02">SELECTED BUILDS / OPEN THE SOURCE</SectionLabel><div className="work-heading"><h2>Built, broken,<br/><em>built better.</em></h2><p>Not just a list of technologies.<br/>A look at the problems, decisions<br/>and systems behind each build.</p></div><div className="project-filters" role="group" aria-label="Filter projects">{['ALL','PRODUCT','BACKEND','INFRA'].map(filter=><button key={filter} className={projectFilter===filter?'active':''} onClick={()=>setProjectFilter(filter)} aria-pressed={projectFilter===filter}>{filter}<span>{filter==='ALL'?projects.length:projects.filter(p=>p.category===filter).length}</span></button>)}</div><motion.div layout className="project-list">{visibleProjects.map((p,i)=><Reveal key={p.number} className={`project-card project-${p.tone}`} delay={i*.07}><div className="project-topline"><span>{p.number} / {p.eyebrow}</span><span>CASE FILE — 0{ i+1 }</span></div><ProjectArtwork project={p}/><div className="project-info"><div className="project-main"><div className="project-title-line"><h3>{p.name}</h3><span>0{ i+1 }</span></div><p className="project-summary">{p.summary}</p><p className="project-story">{p.story}</p><div className="project-facts">{p.facts.map(f=><div key={f.label}><small>{f.label}</small><b>{f.value}</b></div>)}</div><div className="project-features"><span>WHAT'S INSIDE</span>{p.features.map(f=><div key={f}><ChevronRight size={13}/>{f}</div>)}</div>{p.caveat&&<p className="project-caveat"><b>Honest build note</b> — {p.caveat}</p>}<div className="tag-list">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div><div className="project-actions"><a className="source-link" href={p.href} target="_blank" rel="noreferrer"><Github size={16}/> VIEW SOURCE <ArrowUpRight size={16}/></a>{p.live&&<a className="live-link" href={p.live} target="_blank" rel="noreferrer">OPEN LIVE PROJECT <ArrowUpRight size={15}/></a>}<span className="project-note">Made to learn. Built to work.</span></div></div></Reveal>)}</motion.div></section>

    <section className="approach" id="approach"><div className="approach-inner"><SectionLabel n="03">HOW I LIKE TO BUILD</SectionLabel><div className="approach-heading"><h2>Good software<br/>is a series of <em>good decisions.</em></h2><p>I’m interested in the details that make a project hold together — not only the demo that makes it look finished.</p></div><div className="process-grid"><div><span>01</span><Code2/><h3>Understand</h3><p>Start with the actual problem. Work out what the user needs and what the system must guarantee.</p></div><div><span>02</span><Workflow/><h3>Structure</h3><p>Shape the API, data model and boundaries before complexity starts spreading everywhere.</p></div><div><span>03</span><Terminal/><h3>Implement</h3><p>Build in small steps, test behaviour and debug the real cause instead of hiding symptoms.</p></div><div><span>04</span><GitBranch/><h3>Improve</h3><p>Review what is missing, document trade-offs and make the next iteration more reliable.</p></div></div></div></section>

    <section className="toolkit section-wrap" id="toolkit"><SectionLabel n="04">TOOLS I REACH FOR</SectionLabel><div className="toolkit-heading"><h2>My current<br/><em>working set.</em></h2><p>Tools change. The fundamentals<br/>and the willingness to learn<br/>are what I keep investing in.</p></div><div className="skill-grid">{skills.map((g,i)=><Reveal className="skill-group" key={g.title} delay={i*.08}><div className="skill-group-head"><g.icon size={22}/><span>0{i+1}</span></div><h3>{g.title}</h3><small>{g.sub}</small><div>{g.items.map(x=><button type="button" className={activeSkill===x?'selected':''} key={x} onClick={()=>setActiveSkill(activeSkill===x?'':x)} aria-pressed={activeSkill===x}>{x}</button>)}</div></Reveal>)}</div><div className={`skill-detail ${activeSkill?'visible':''}`} aria-live="polite">{activeSkill ? <><span>SELECTED TOOL</span><b>{activeSkill}</b><small>Part of my hands-on learning and project toolkit. Select another to explore.</small></> : <><span>INTERACTIVE TOOLKIT</span><b>Pick a technology.</b><small>Tap any skill above to highlight it.</small></>}</div></section>

    <section className="contact" id="contact"><div className="contact-doodle">✳</div><SectionLabel n="05">HAVE SOMETHING IN MIND?</SectionLabel><div className="contact-content"><span className="eyebrow">INTERNSHIPS · COLLABORATIONS · GOOD CONVERSATIONS</span><h2>Let's build<br/><em>something useful.</em></h2><p>I’m looking for opportunities to contribute, learn from good engineering teams and work on software that solves real problems.</p><a className="contact-cta" href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <MoveUpRight size={18}/></a></div><div className="contact-bottom"><a href="https://github.com/chowgulesonakshi-lab" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB</a><a href="https://www.linkedin.com/in/sonakshi-chowgule-2088bb32b/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN</a><a href="#home">BACK TO TOP ↑</a></div></section>
    <footer><a className="wordmark" href="#home">sonakshi<span>.</span></a><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><span>© 2026</span></footer>
  </main>
}
export default App
