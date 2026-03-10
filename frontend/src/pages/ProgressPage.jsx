import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, Clock, Circle, Trophy, Zap, TrendingUp, Flame } from 'lucide-react';
import { DifficultyBadge, ProgressBar, StatCard, EmptyState } from '../components/ui/UIKit';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts';

const S_COLORS = { completed:'#0ef6cc', in_progress:'#a78bfa', not_started:'#1e2d3d' };

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card px-4 py-3 text-sm" style={{ border:'1px solid var(--border-hi)' }}>
      <p className="font-mono text-xs mb-1" style={{ color:'var(--text-lo)' }}>{payload[0].name}</p>
      <p className="font-display font-bold">{payload[0].value}</p>
    </div>
  );
};

export default function ProgressPage() {
  const { user } = useAuth();
  const [progress, setProgress] = useState([]);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/progress/user').then(({ data }) => {
      setProgress(data.progress);
      setStats(data.stats);
    }).finally(() => setLoading(false));
  }, []);

  const filtered = filter==='all' ? progress : progress.filter(p => p.status===filter);

  const pieData = [
    { name:'Completed',   value: stats?.completed||0,   color:'#0ef6cc' },
    { name:'In Progress', value: stats?.inProgress||0,  color:'#a78bfa' },
    { name:'Not Started', value: Math.max(0,(stats?.totalSkills||0)-(stats?.completed||0)-(stats?.inProgress||0)), color:'#1e2d3d' },
  ].filter(d => d.value > 0);

  const byCategory = progress.reduce((acc, p) => {
    const cat = (p.skillId?.category || 'Other').split(' ')[0];
    if (!acc[cat]) acc[cat] = { cat, done:0, active:0 };
    if (p.status==='completed') acc[cat].done++;
    if (p.status==='in_progress') acc[cat].active++;
    return acc;
  }, {});
  const barData = Object.values(byCategory);

  const xpPct = ((user?.xp||0) % 500) / 500 * 100;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }}>
        <h1 className="font-display font-bold mb-1" style={{ fontSize:'clamp(1.6rem,3vw,2.4rem)' }}>
          Your <span className="text-teal">Analytics</span>
        </h1>
        <p className="font-body text-sm" style={{ color:'var(--text-mid)' }}>Track your learning journey and celebrate milestones.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Trophy}      label="LEVEL"     value={user?.level||1}     sub={`${user?.xp||0} total XP`}  accentColor="#f9a825" delay={0} />
        <StatCard icon={CheckCircle} label="MASTERED"  value={stats?.completed||0} sub="skills done"               accentColor="#0ef6cc" delay={0.07} />
        <StatCard icon={Zap}         label="TOTAL XP"  value={user?.xp||0}        sub="experience earned"          accentColor="#a78bfa" delay={0.14} />
        <StatCard icon={Flame}       label="STREAK"    value={`${user?.streak||0}🔥`} sub="consecutive days"      accentColor="#ff4757" delay={0.21} />
      </div>

      {/* XP bar card */}
      <motion.div className="card p-5" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2 }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold">Level {user?.level||1}</span>
            <span className="pill pill-teal">Active</span>
          </div>
          <span className="font-mono text-sm" style={{ color:'var(--text-mid)' }}>
            {((user?.xp||0)%500)} / 500 XP
          </span>
        </div>
        <ProgressBar value={xpPct} color="teal" showPct={false} />
        <p className="font-body text-xs mt-2" style={{ color:'var(--text-lo)' }}>
          {500-((user?.xp||0)%500)} XP until Level {(user?.level||1)+1}
        </p>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div className="card p-6" initial={{ opacity:0, scale:0.96 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.2 }}>
          <h3 className="font-display font-bold text-lg mb-5">Status Distribution</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={62} outerRadius={92}
                  paddingAngle={4} dataKey="value">
                  {pieData.map((e,i) => (
                    <Cell key={i} fill={e.color}
                      style={{ filter: `drop-shadow(0 0 10px ${e.color}60)` }} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={v => <span style={{ color:'var(--text-mid)', fontFamily:'Outfit', fontSize:13 }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState icon={Trophy} title="No data yet" desc="Start completing skills to see charts." />
          )}
        </motion.div>

        <motion.div className="card p-6" initial={{ opacity:0, scale:0.96 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.3 }}>
          <h3 className="font-display font-bold text-lg mb-5">Progress by Category</h3>
          {barData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} barGap={3} barSize={14} margin={{ left:-20 }}>
                <CartesianGrid strokeDasharray="2 4" />
                <XAxis dataKey="cat" tick={{ fill:'rgba(255,255,255,.3)', fontSize:11, fontFamily:'JetBrains Mono' }}
                  axisLine={false} tickLine={false} />
                <YAxis tick={{ fill:'rgba(255,255,255,.3)', fontSize:11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="done"   name="Completed"   fill="#0ef6cc" radius={[4,4,0,0]} style={{ filter:'drop-shadow(0 0 8px rgba(14,246,204,.4))' }} />
                <Bar dataKey="active" name="In Progress" fill="#a78bfa" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState icon={TrendingUp} title="No data yet" desc="Track some skills to populate this chart." />
          )}
        </motion.div>
      </div>

      {/* Skill table */}
      <motion.div className="card p-6" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }}>
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <h3 className="font-display font-bold text-lg">All Skills</h3>
          <div className="flex gap-1 card p-1">
            {['all','completed','in_progress','not_started'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className="px-3 py-1.5 rounded-lg font-body text-xs font-medium transition-all duration-200"
                style={filter===f
                  ? { background:'rgba(14,246,204,.12)', color:'var(--teal)' }
                  : { color:'var(--text-lo)' }}>
                {f.replace('_',' ')}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">{[...Array(4)].map((_,i) => <div key={i} className="h-16 shimmer rounded-xl"/>)}</div>
        ) : filtered.length === 0 ? (
          <EmptyState icon={Circle} title="Nothing here" desc="No skills match this filter." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filtered.map((p, i) => {
              const status = p.status;
              const SIcon = status==='completed' ? CheckCircle : status==='in_progress' ? Clock : Circle;
              const sColor = S_COLORS[status];
              return (
                <motion.div key={p._id} className="flex items-center gap-4 p-4 rounded-xl transition-colors"
                  style={{ background:'rgba(255,255,255,.02)', border:'1px solid var(--border)' }}
                  layout initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:i*0.03 }}>
                  <SIcon size={18} style={{ color:sColor, flexShrink:0, filter:`drop-shadow(0 0 6px ${sColor})` }} />
                  <div className="flex-1 min-w-0">
                    <p className="font-body font-medium text-sm truncate">{p.skillId?.skillName}</p>
                    <p className="font-body text-xs" style={{ color:'var(--text-lo)' }}>{p.skillId?.category}</p>
                    {status==='in_progress' && (
                      <ProgressBar value={p.completionPercentage} color="teal" showPct={false} className="mt-2" />
                    )}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <DifficultyBadge level={p.skillId?.difficulty} />
                    {status==='completed' && p.completedAt && (
                      <p className="font-mono text-xs mt-1" style={{ color:'var(--text-lo)' }}>
                        {new Date(p.completedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}
