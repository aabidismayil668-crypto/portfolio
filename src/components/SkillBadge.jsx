import { motion } from 'framer-motion'

export default function SkillBadge({ skill, index }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.45, ease: 'easeOut' }}
      className="rounded-2xl border border-violet-500/30 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 backdrop-blur-xl shadow-[0_20px_60px_rgba(124,58,237,0.12)]"
    >
      {skill}
    </motion.span>
  )
}
