import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import LoadingScreen from './components/LoadingScreen'
import ProjectCard from './components/ProjectCard'
import SectionHeading from './components/SectionHeading'
import SkillBadge from './components/SkillBadge'

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Git', 'GitHub']

const projects = [
  {
    title: 'Pixel Prism',
    description:
      'A modern landing page concept with interactive glassmorphism panels, vibrant gradients, and polished micro-interactions.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    githubUrl: 'https://github.com/aabidismayil668-crypto',
    demoUrl: 'https://github.com/aabidismayil668-crypto',
  },
  {
    title: 'Portfolio Pulse',
    description:
      'A responsive portfolio dashboard built to showcase personal brand, projects, and growth with a sleek night mode aesthetic.',
    tags: ['JavaScript', 'CSS', 'HTML'],
    githubUrl: 'https://github.com/aabidismayil668-crypto',
    demoUrl: 'https://github.com/aabidismayil668-crypto',
  },
  {
    title: 'Dev Craft Studio',
    description:
      'A case study site prototype highlighting development process, skillset, and project outcomes with elegant animations.',
    tags: ['React', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/aabidismayil668-crypto',
    demoUrl: 'https://github.com/aabidismayil668-crypto',
  },
]

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-950 text-slate-100">
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.22),transparent_35%)]" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(124,58,237,0.18),transparent_55%)] blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between gap-4 py-4 text-slate-300">
          <a href="#home" className="text-xl font-semibold uppercase tracking-[0.28em] text-violet-300">
            ZAIM
          </a>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:bg-violet-500/20"
          >
            Contact
          </a>
        </header>

        <main id="home" className="flex flex-1 flex-col justify-center gap-12 py-10 lg:justify-between">
          <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-violet-500/20 bg-white/5 px-4 py-2 text-sm text-violet-200 shadow-[0_0_60px_rgba(124,58,237,0.1)] backdrop-blur-xl">
                <Sparkles className="h-4 w-4 text-violet-300" />
                Frontend Developer · Payyanur
              </div>
              <div className="space-y-6">
                <p className="text-xl font-medium uppercase tracking-[0.32em] text-violet-300/90 sm:text-2xl">
                  Hello, I'm
                </p>
                <h1 className="text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
                  Zainul Aabid Ismayil M K
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
                  Passionate learner with an interest in web development and technology. Focused on building modern web applications and continuously improving my skills.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-violet-400"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-violet-500/30 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-fuchsia-400/40 hover:bg-white/10"
                >
                  Contact Me
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative mx-auto flex aspect-[4/5] w-full max-w-md items-end justify-center overflow-hidden rounded-[38px] border border-white/10 bg-gradient-to-br from-violet-900 via-slate-950 to-slate-900 p-6 shadow-[0_35px_120px_rgba(15,23,42,0.4)]"
            >
              <div className="absolute inset-0 rounded-[38px] bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.12),transparent_30%)]" />
              <div className="relative flex h-full w-full flex-col justify-between gap-6">
                <div className="rounded-[28px] border border-violet-500/10 bg-white/5 p-5 backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.3em] text-violet-200/80">Current Focus</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">MERN stack & modern frontend</h2>
                </div>
                <div className="grid gap-4 rounded-[28px] border border-violet-500/10 bg-slate-950/80 p-5 shadow-[0_20px_80px_rgba(99,102,241,0.14)]">
                  <div className="rounded-3xl bg-violet-500/5 p-4 text-sm text-slate-200">Web application design and responsive interfaces</div>
                  <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-200">Interactive experiences with animations and accessibility</div>
                  <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-200">Clean code, deploy-ready and SEO-friendly structure</div>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        <section id="about" className="mt-24 scroll-mt-24">
          <SectionHeading
            eyebrow="About Me"
            title="A learner building modern experiences"
            description="Hello! My name is Zainul Aabid. I am a passionate and enthusiastic learner with an interest in web development and technology. I enjoy building websites, exploring new programming concepts, and improving my skills through practical projects. I am currently focusing on developing my expertise in HTML, CSS, JavaScript, and the MERN stack. I am always eager to learn new technologies, take on challenges, and create meaningful digital experiences."
          />

          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div className="space-y-6 rounded-[36px] border border-violet-500/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.25)] backdrop-blur-xl">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300/80">Education</p>
                <h3 className="text-xl font-semibold text-white">Computer Science Engineering</h3>
                <p className="text-slate-300">Building a strong foundation in software engineering, system design, and development best practices.</p>
              </div>
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300/80">Experience</p>
                <h3 className="text-xl font-semibold text-white">Fresher</h3>
                <p className="text-slate-300">No professional experience yet, but actively learning, building projects, and collaborating on challenges.</p>
              </div>
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300/80">Career Goal</p>
                <h3 className="text-xl font-semibold text-white">Become a professional software developer</h3>
                <p className="text-slate-300">Dreaming of shipping impactful digital products while growing as a developer in every phase.</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {['Motivated', 'Curious', 'Practical', 'Detail-Oriented'].map((detail) => (
                <div key={detail} className="rounded-[28px] border border-violet-500/10 bg-slate-950/80 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.2)] backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.28em] text-violet-300/70">{detail}</p>
                  <p className="mt-3 text-lg font-semibold text-white">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="mt-24 scroll-mt-24">
          <SectionHeading
            eyebrow="Skills"
            title="Technical strengths"
            description="A curated skillset organized for responsive frontend development, application logic, and version control workflows."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, index) => (
              <SkillBadge key={skill} skill={skill} index={index} />
            ))}
          </div>
        </section>

        <section id="projects" className="mt-24 scroll-mt-24">
          <SectionHeading
            eyebrow="Projects"
            title="Recent work"
            description="Three placeholder case studies that illustrate polished design, modern motion, and responsive structure."
          />

          <div className="grid gap-8 xl:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} index={index} {...project} />
            ))}
          </div>
        </section>

        <section id="contact" className="mt-24 scroll-mt-24">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something together"
            description="Reach out by email or connect on LinkedIn and GitHub to discuss collaborations, internships, or new ideas."
          />

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6 rounded-[36px] border border-violet-500/10 bg-white/5 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.25)] backdrop-blur-xl">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300/80">Email</p>
                <a href="mailto:aabidismayil668@gmail.com" className="text-lg font-semibold text-white transition hover:text-violet-300">
                  aabidismayil668@gmail.com
                </a>
              </div>
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300/80">LinkedIn</p>
                <a href="https://www.linkedin.com/in/zainul-aabid-59a609320" target="_blank" rel="noreferrer" className="text-lg font-semibold text-white transition hover:text-violet-300">
                  linkedin.com/in/zainul-aabid-59a609320
                </a>
              </div>
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-violet-300/80">GitHub</p>
                <a href="https://github.com/aabidismayil668-crypto" target="_blank" rel="noreferrer" className="text-lg font-semibold text-white transition hover:text-violet-300">
                  github.com/aabidismayil668-crypto
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-[36px] border border-violet-500/10 bg-slate-950/80 p-8 shadow-[0_40px_120px_rgba(15,23,42,0.22)] backdrop-blur-xl">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.28em] text-violet-300/80">Ready to connect?</p>
                <h3 className="text-3xl font-semibold text-white">Send a message or say hi</h3>
                <p className="text-slate-400">I am happy to talk about projects, internship opportunities, or any frontend ideas you want to build.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <a href="mailto:aabidismayil668@gmail.com" className="rounded-3xl bg-violet-500/10 px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-violet-500/20">
                  <Mail className="mx-auto mb-2 h-5 w-5 text-violet-300" />
                  Email Me
                </a>
                <a href="https://github.com/aabidismayil668-crypto" target="_blank" rel="noreferrer" className="rounded-3xl bg-white/5 px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-white/10">
                  <Github className="mx-auto mb-2 h-5 w-5 text-slate-100" />
                  GitHub Profile
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-24 border-t border-violet-500/10 pt-8 text-sm text-slate-500">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Zainul Aabid. All rights reserved.</p>
            <div className="flex items-center gap-4 text-slate-300">
              <a href="https://www.linkedin.com/in/zainul-aabid-59a609320" target="_blank" rel="noreferrer" className="transition hover:text-violet-300">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://github.com/aabidismayil668-crypto" target="_blank" rel="noreferrer" className="transition hover:text-violet-300">
                <Github className="h-5 w-5" />
              </a>
              <a href="mailto:aabidismayil668@gmail.com" className="transition hover:text-violet-300">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
