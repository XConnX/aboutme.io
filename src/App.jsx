import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion'
import { Mail, Copy, Check, Terminal, ShieldCheck, Cpu, Lock, Bug, MapPin, ArrowUpRight, Menu, X, Flag, GraduationCap, Briefcase, ChevronDown, Send, ScanLine } from 'lucide-react'
import { profile, stats, skills, marquee, timeline, certs, repos, projects } from './data.js'
import { NetworkCanvas, CursorGlow, Scramble, Typewriter, TiltCard, Magnetic, CountUp, Reveal, reduced } from './fx.jsx'

const ICONS = { Bug, Lock, Terminal, Cpu, ShieldCheck, MapPin }
const NAV = ['about', 'skills', 'experience', 'certs', 'projects', 'ctf', 'contact']
const ease = [0.16, 1, 0.3, 1]

const GitHubIcon = p => (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...p}><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>)
const LinkedInIcon = p => (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...p}><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>)

/* ---------- Boot loader ---------- */
const BOOT = ['[ OK ] Initializing secure shell', '[ OK ] Loading exploit-free kernel', '[ OK ] Mounting /home/xconnx', '[ OK ] Decrypting profile…', '> ACCESS GRANTED']
function Boot({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (n < BOOT.length) { const t = setTimeout(() => setN(n + 1), 230); return () => clearTimeout(t) }
    const t = setTimeout(onDone, 450); return () => clearTimeout(t)
  }, [n])
  return (
    <motion.div className="boot" exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .7, ease }}>
      <div className="boot-in">
        {BOOT.slice(0, n).map((l, i) => <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={i === BOOT.length - 1 ? 'granted' : ''}>{l}</motion.div>)}
        <div className="boot-bar"><motion.span animate={{ width: `${(n / BOOT.length) * 100}%` }} /></div>
      </div>
    </motion.div>
  )
}

/* ---------- Navigation ---------- */
function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 30)
    addEventListener('scroll', onScroll)
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => { removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  return (
    <>
      <motion.nav className={'nav' + (scrolled ? ' scrolled' : '')} initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: .8, ease, delay: .2 }}>
        <a href="#top" className="logo"><ShieldCheck size={20} /> {profile.handle}<span>@kl:~$</span></a>
        <div className="nav-links">
          {NAV.map(id => (
            <a key={id} href={'#' + id} className={active === id ? 'active' : ''}>
              {active === id && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className="lbl">./{id}</span>
            </a>
          ))}
        </div>
        <Magnetic href="#contact" className="primary sm hide-m"><Mail size={15} /> Contact</Magnetic>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ clipPath: 'circle(0% at 92% 4%)' }} animate={{ clipPath: 'circle(150% at 92% 4%)' }} exit={{ clipPath: 'circle(0% at 92% 4%)' }} transition={{ duration: .6, ease }}>
            {NAV.map((id, i) => (
              <motion.a key={id} href={'#' + id} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 + i * .06 }}>
                <span>0{i + 1}</span>{id}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ---------- Hero ---------- */
const TERM = [
  [['p', '$ '], ['c', 'whoami']], [['m', 'johnathan_thunderbirds (aka XConnX)']],
  [['p', '$ '], ['c', 'cat profile.json']], [['m', '{']],
  [['k', '  "location"'], ['m', ': "Kuala Lumpur, MY",']], [['k', '  "focus"'], ['m', ': ["ethical hacking", "CTF"],']],
  [['k', '  "cert"'], ['m', ': "EC-Council PfEH",']], [['k', '  "langs"'], ['m', ': ["python","bash","js","java","c++"]']], [['m', '}']],
  [['p', '$ '], ['c', './find_flag.sh --next']], [['p', '[+] '], ['g', 'flag{always_learning} ✔']],
]
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const op = useTransform(scrollYProgress, [0, .8], [1, 0])
  const [lines, setLines] = useState(0)
  useEffect(() => { if (lines < TERM.length) { const t = setTimeout(() => setLines(lines + 1), lines === 0 ? 1400 : 300); return () => clearTimeout(t) } }, [lines])
  const letters = profile.name.split('')
  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div className="hero-copy" style={{ y, opacity: op }}>
        <motion.div className="tag" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}>
          <span className="dot" /> SYSTEM ONLINE · {profile.location}
        </motion.div>
        <h1>
          <motion.span className="hi" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}>Hi, I'm </motion.span>
          <span className="glitch" data-text={profile.name}>
            {letters.map((l, i) => (
              <motion.span key={i} style={{ display: 'inline-block' }} initial={{ opacity: 0, y: 60, rotateX: -90 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: .5 + i * .05, duration: .8, ease }}>{l}</motion.span>
            ))}
          </span>
          <motion.span className="sur" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: .8, ease }}>{profile.surname}</motion.span>
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}><Typewriter words={profile.roles} /></motion.div>
        <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: .8 }}>
          IT programmer turned security enthusiast. I write code, break code and play Capture The Flag as <b>{profile.handle}</b>, documenting every challenge I solve along the way.
        </motion.p>
        <motion.div className="btns" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45 }}>
          <Magnetic href="#ctf" className="primary"><Flag size={17} /> view_writeups()</Magnetic>
          <Magnetic href="#contact"><Mail size={17} /> contact --me</Magnetic>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: .9, rotateY: -15 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ delay: .9, duration: 1, ease }} className="hero-term-wrap">
        <TiltCard className="terminal" max={6}>
          <div className="t-bar"><i /><i /><i /><b><Terminal size={13} /> xconnx@kali: ~</b></div>
          <div className="t-body">
            {TERM.slice(0, lines).map((l, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>{l.map(([c, t], j) => <span key={j} className={c}>{t}</span>)}</motion.div>
            ))}
            <span className="caret">▋</span>
          </div>
          <div className="scan" />
        </TiltCard>
      </motion.div>

      <motion.a href="#about" className="scroll-cue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} aria-label="Scroll down">
        <motion.span animate={reduced ? {} : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}><ChevronDown /></motion.span>
      </motion.a>
    </section>
  )
}

function Marquee() {
  const row = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden>
      <div className="track">{row.map((m, i) => <span key={i}>{m}<i>◆</i></span>)}</div>
    </div>
  )
}

const Head = ({ n, title }) => (
  <Reveal className="sec-head">
    <span className="num">{n}.</span><Scramble as="h2" text={title} /><motion.span className="rule" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} />
  </Reveal>
)

/* ---------- About ---------- */
function About() {
  return (
    <section id="about">
      <Head n="01" title="whoami" />
      <div className="about-grid">
        <Reveal><TiltCard className="about-card" max={3}>
          <p>I'm Johnathan, a Sarawakian now based in Kuala Lumpur. I earned a Diploma in Programming (Information Technology) at Polytechnic Mukah, where my final-year project, a <b>Voting Management System</b>, received a silver award.</p>
          <p>My first job was hands-on: fixing hardware, chasing bugs and supporting users as a computer technician in Sibu. That curiosity about how systems fail pulled me toward security.</p>
          <p>Today I focus on <b className="neon">ethical hacking and secure programming</b>. I'm EC-Council trained in <i>Programming for Ethical Hacker</i>, and I sharpen my skills by competing in CTFs and publishing my write-ups.</p>
        </TiltCard></Reveal>
        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * .1}>
              <TiltCard className="stat" max={10}>
                <b>{typeof s.value === 'number' ? <CountUp to={s.value} suffix={s.suffix} /> : s.value}</b>
                <span>{s.label}</span>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Skills ---------- */
function Skills() {
  return (
    <section id="skills">
      <Head n="02" title="Arsenal" />
      <div className="skills">
        {skills.map((s, i) => {
          const Icon = ICONS[s.icon]
          return (
            <Reveal key={s.title} delay={i * .1}>
              <TiltCard className="skill">
                <div className="ico"><Icon size={22} /></div>
                <h3>{s.title}</h3>
                <motion.div className="chips" initial="h" whileInView="s" viewport={{ once: true }} variants={{ s: { transition: { staggerChildren: .07, delayChildren: .3 } } }}>
                  {s.items.map(it => <motion.span key={it} className="chip" variants={{ h: { opacity: 0, scale: .6 }, s: { opacity: 1, scale: 1 } }}>{it}</motion.span>)}
                </motion.div>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- Experience ---------- */
function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })
  return (
    <section id="experience">
      <Head n="03" title="Log history" />
      <div className="timeline" ref={ref}>
        <div className="tl-track"><motion.div className="tl-fill" style={{ scaleY: h }} /></div>
        {timeline.map((t, i) => (
          <Reveal key={i} delay={.05} className="tl" y={40}>
            <motion.div className="tl-node" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ type: 'spring', stiffness: 300 }}>
              {t.type === 'edu' ? <GraduationCap size={16} /> : <Briefcase size={16} />}
            </motion.div>
            <TiltCard max={3}>
              <div className="when">{t.when} <em>{t.tag}</em></div>
              <h3>{t.title}</h3>
              <div className="where">{t.where}</div>
              <ul>{t.points.map(p => <li key={p}>{p}</li>)}</ul>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Certs ---------- */
function Certs() {
  return (
    <section id="certs">
      <Head n="04" title="Credentials" />
      <div className="grid2">
        {certs.map((c, i) => {
          const Icon = ICONS[c.icon]
          return (
            <Reveal key={c.title} delay={i * .12}>
              <TiltCard className="cert">
                <motion.div className="badge" whileHover={{ rotate: 360 }} transition={{ duration: .8 }}><Icon size={26} /></motion.div>
                <div className="issuer">{c.issuer}</div>
                <h3>{c.title}</h3>
                <div className="meta">{c.meta}</div>
                <div className="shine" />
              </TiltCard>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- Projects ---------- */
function Projects() {
  return (
    <section id="projects">
      <Head n="05" title="Projects" />
      {projects.map(p => (
        <Reveal key={p.name}>
          <a href={p.url} target="_blank" rel="noopener" className="repo-link">
            <TiltCard className="project" max={4}>
              <div className="proj-shot"><img src={import.meta.env.BASE_URL + 'gempita-preview.jpg'} alt="Laman utama Gempita CTF" loading="lazy" /></div>
              <div className="proj-body">
                <div className="repo-top"><span className="proj-tag"><Flag size={14} /> {p.tag}</span><ArrowUpRight className="arrow" size={22} /></div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="chips">{p.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
                <div className="proj-links">
                  <span className="go">Play now →</span>
                  <span className="go muted" onClick={e => { e.preventDefault(); window.open(p.repo, '_blank', 'noopener') }}>Source on GitHub ↗</span>
                </div>
              </div>
            </TiltCard>
          </a>
        </Reveal>
      ))}
    </section>
  )
}

/* ---------- CTF ---------- */
function CTF() {
  return (
    <section id="ctf">
      <Head n="06" title="CTF write-ups" />
      <div className="grid2">
        {repos.map((r, i) => (
          <Reveal key={r.name} delay={i * .12}>
            <a href={r.url} target="_blank" rel="noopener" className="repo-link">
              <TiltCard className="repo">
                <div className="repo-top"><ScanLine size={20} /><ArrowUpRight className="arrow" size={20} /></div>
                <h3>{r.name}</h3>
                <p>{r.desc}</p>
                <span className="go">cat README.md →</span>
              </TiltCard>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="center" delay={.2}>
        <Magnetic href={profile.github} target="_blank" rel="noopener"><GitHubIcon /> More on GitHub</Magnetic>
      </Reveal>
    </section>
  )
}

/* ---------- Contact ---------- */
function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { location.href = `mailto:${profile.email}` }
  }
  return (
    <section id="contact" className="contact">
      <Reveal><div className="tag"><span className="dot" /> 07. ESTABLISH CONNECTION</div></Reveal>
      <Scramble as="h2" text="Let's build something secure" className="big" />
      <Reveal delay={.1}><p>Open to opportunities in cyber security, CTF teams and collaboration. My inbox is always open.</p></Reveal>
      <Reveal delay={.2}>
        <div className="email-box">
          <Mail size={18} className="neon" />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <motion.button onClick={copy} whileTap={{ scale: .9 }} aria-label="Copy email">
            <AnimatePresence mode="wait">
              {copied
                ? <motion.span key="c" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check size={16} /> Copied</motion.span>
                : <motion.span key="n" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Copy size={16} /> Copy</motion.span>}
            </AnimatePresence>
          </motion.button>
        </div>
      </Reveal>
      <Reveal delay={.3} className="socials">
        <Magnetic href={`mailto:${profile.email}`} className="primary"><Send size={17} /> Send email</Magnetic>
        <Magnetic href={profile.linkedin} target="_blank" rel="noopener"><LinkedInIcon /> LinkedIn</Magnetic>
        <Magnetic href={profile.github} target="_blank" rel="noopener"><GitHubIcon /> GitHub</Magnetic>
      </Reveal>
    </section>
  )
}

export default function App() {
  const [booted, setBooted] = useState(reduced)
  const { scrollYProgress } = useScroll()
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  return (
    <>
      <AnimatePresence>{!booted && <Boot key="boot" onDone={() => setBooted(true)} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: sx }} />
      <NetworkCanvas />
      <div className="grid-bg" />
      <div className="noise" />
      <CursorGlow />
      {booted && (
        <>
          <Nav />
          <main>
            <Hero />
            <Marquee />
            <About />
            <Skills />
            <Experience />
            <Certs />
            <Projects />
            <CTF />
            <Contact />
          </main>
          <footer>© {new Date().getFullYear()} {profile.name} {profile.surname} · <span>{profile.handle}</span> · stay curious, hack ethically</footer>
        </>
      )}
    </>
  )
}
