import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-xl"
    >
      <div className="flex flex-col items-center gap-6 text-center text-slate-100">
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-violet-500/30 bg-violet-500/10 shadow-[0_0_120px_rgba(139,92,246,0.28)]">
          <div className="absolute h-14 w-14 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-500 to-sky-400 blur-2xl opacity-70" />
          <div className="relative h-12 w-12 rounded-full border border-white/10 bg-slate-950" />
        </div>
        <div className="space-y-2">
          <p className="text-lg font-semibold">Loading Portfolio</p>
          <p className="text-sm text-slate-400">Preparing your experience with smooth motion...</p>
        </div>
      </div>
    </motion.div>
  )
}
