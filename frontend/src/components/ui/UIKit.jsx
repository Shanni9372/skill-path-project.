import { motion } from 'framer-motion';

/* ── Animated stat card ─────────────────────────────── */
export const StatCard = ({ icon: Icon, label, value, sub, accentColor = '#0ef6cc', delay = 0, className = '' }) => (
  <motion.div
    className={`card card-glow-teal p-5 flex flex-col gap-3 ${className}`}
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -3 }}
  >
    <div className="flex items-center justify-between">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: accentColor + '15', border: `1px solid ${accentColor}30` }}
      >
        <Icon size={18} style={{ color: accentColor }} />
      </div>
      <span className="font-mono text-xs" style={{ color: accentColor + 'aa' }}>{label}</span>
    </div>
    <div>
      <p className="font-display font-bold text-3xl leading-none mb-1">{value}</p>
      <p className="text-sm" style={{ color: 'var(--text-mid)' }}>{sub}</p>
    </div>
  </motion.div>
);

/* ── Section header ─────────────────────────────────── */
export const SectionHeader = ({ title, subtitle, action, delay = 0 }) => (
  <motion.div
    className="flex items-start justify-between mb-6"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
  >
    <div>
      <h2 className="font-display font-bold text-xl mb-1">{title}</h2>
      {subtitle && <p className="text-sm" style={{ color: 'var(--text-mid)' }}>{subtitle}</p>}
    </div>
    {action}
  </motion.div>
);

/* ── Skill pill badge ───────────────────────────────── */
export const DifficultyBadge = ({ level }) => {
  const map = {
    Beginner:     'pill pill-teal',
    Intermediate: 'pill pill-amber',
    Advanced:     'pill pill-crimson',
  };
  return <span className={map[level] || 'pill pill-neutral'}>{level}</span>;
};

/* ── Empty state ────────────────────────────────────── */
export const EmptyState = ({ icon: Icon, title, desc, action }) => (
  <motion.div
    className="flex flex-col items-center justify-center py-16 text-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    <div className="w-16 h-16 rounded-2xl card flex items-center justify-center mb-4">
      <Icon size={28} style={{ color: 'var(--text-lo)' }} />
    </div>
    <p className="font-display font-semibold text-lg mb-2">{title}</p>
    <p className="text-sm max-w-xs" style={{ color: 'var(--text-mid)' }}>{desc}</p>
    {action && <div className="mt-5">{action}</div>}
  </motion.div>
);

/* ── Progress bar with animated fill ───────────────── */
export const ProgressBar = ({ value = 0, color = 'teal', label, showPct = true, className = '' }) => (
  <div className={`w-full ${className}`}>
    {(label || showPct) && (
      <div className="flex justify-between text-xs mb-2" style={{ color: 'var(--text-mid)' }}>
        {label && <span>{label}</span>}
        {showPct && <span className="font-mono">{Math.round(value)}%</span>}
      </div>
    )}
    <div className="bar-track">
      <motion.div
        className={`bar-fill-${color}`}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
      />
    </div>
  </div>
);

/* ── Loading spinner ────────────────────────────────── */
export const Spinner = ({ size = 20 }) => (
  <div
    style={{
      width: size, height: size,
      border: `2px solid rgba(14,246,204,0.2)`,
      borderTopColor: 'var(--teal)',
      borderRadius: '50%',
      animation: 'spin 0.75s linear infinite',
    }}
  />
);

/* ── Skeleton loader ────────────────────────────────── */
export const Skeleton = ({ h = 'h-10', rounded = 'rounded-xl', className = '' }) => (
  <div className={`shimmer ${h} ${rounded} ${className}`} />
);

/* ── Teal glow dot (online indicator) ──────────────── */
export const GlowDot = ({ color = 'var(--teal)' }) => (
  <span
    className="relative flex w-2.5 h-2.5"
    style={{ '--dot-color': color }}
  >
    <span
      className="absolute inline-flex h-full w-full rounded-full opacity-75"
      style={{ background: color, animation: 'pulseRing 1.8s ease-out infinite' }}
    />
    <span className="relative inline-flex rounded-full w-2.5 h-2.5" style={{ background: color }} />
  </span>
);
