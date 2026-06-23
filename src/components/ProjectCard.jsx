import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

export default function ProjectCard({ title, description, tags, image, githubUrl, demoUrl, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.12, duration: 0.5, ease: 'easeOut' }}
      className="group overflow-hidden rounded-[32px] border border-violet-500/10 bg-slate-950/70 shadow-[0_35px_120px_rgba(15,23,42,0.25)] backdrop-blur-xl"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-fuchsia-700 to-slate-900">
        <img src={image} alt={title} className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.28),_transparent_35%)]" />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <div className="flex gap-2">
            <a href={githubUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-slate-100 transition hover:bg-violet-500/20">
              <Github size={18} />
            </a>
            <a href={demoUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-slate-100 transition hover:bg-fuchsia-500/20">
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
        <p className="text-sm leading-7 text-slate-300">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-violet-500/20 bg-white/5 px-3 py-1 text-xs text-slate-300">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
