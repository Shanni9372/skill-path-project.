import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 mesh-bg" style={{ background: 'var(--void)' }}>
      <motion.div className="flex flex-col items-center gap-8"
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
        <div className="relative w-20 h-20">
          <svg className="absolute inset-0 anim-spin-slow" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(14,246,204,0.2)" strokeWidth="1" strokeDasharray="8 5" />
          </svg>
          <motion.div className="absolute inset-3 rounded-full"
            style={{ border: '1px solid rgba(14,246,204,0.3)' }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }} />
          <div className="absolute inset-6 rounded-full flex items-center justify-center text-2xl"
            style={{ background: 'linear-gradient(135deg,rgba(14,246,204,.15),rgba(124,58,237,.2))' }}>
            🎯
          </div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <h1 className="font-display font-bold text-2xl text-teal">SkillPath</h1>
          <div className="flex gap-1.5">
            {[0,1,2].map(i => (
              <motion.div key={i} className="w-1.5 h-1.5 rounded-full"
                style={{ background: 'var(--teal)' }}
                animate={{ opacity: [0.2, 1, 0.2], scaleY: [0.5, 1.5, 0.5] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.18 }} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
