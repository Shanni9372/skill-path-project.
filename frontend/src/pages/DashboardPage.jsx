import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Zap, TrendingUp, CheckCircle, Clock, ArrowRight, Map, Flame, Trophy, Target } from 'lucide-react';
import DashboardOrb from '../components/3d/DashboardOrb';
import { StatCard, ProgressBar, EmptyState, DifficultyBadge } from '../components/ui/UIKit';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const WEEKLY = [
  { day:'Mon', xp:0 }, { day:'Tue', xp:120 }, { day:'Wed', xp:80 },
  { day:'Thu', xp:200 }, { day:'Fri', xp:150 }, { day:'Sat', xp:300 }, { day:'Sun', xp:100 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card px-4 py-3 text-sm" style={{ border:'1px solid var(--border-hi)', minWidth:100 }}>
      <p className="font-mono text-xs mb-1" style={{ color:'var(--text-lo)' }}>{label}</p>
      <p className="font-display font-bold" style={{ color:'var(--teal)' }}>{payload[0].value} XP</p>
    </div>
  );
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/progress/user');
        setStats(data.stats);
        setRecent(data.progress.slice(0, 5));
        if (user?.activeRoadmap) {
          const id = user.activeRoadmap._id || user.activeRoadmap;
          const r = await api.get(`/roadmaps/${id}`);
          setRoadmap(r.data.roadmap);
        }
      } catch {} finally { setLoading(false); }
    };
    load();
  }, [user]);

  const xpPct = ((user?.xp || 0) % 500) / 500 * 100;
  const completedPct = stats ? Math.round((stats.completed / Math.max(stats.totalSkills, 1)) * 100) : 0;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">

      {/* Header */}
      <motion.div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4 }}>
        <div>
          <h1 className="font-display font-bold mb-1" style={{ fontSize:'clamp(1.6rem,3vw,2.4rem)' }}>
            Hey, <span className="text-teal">{user?.name?.split(' ')[0]}</span> 👾
          </h1>
          <p className="font-body text-sm" style={{ color:'var(--text-mid)' }}>
            Track your progress and keep the momentum going.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="card px-4 py-2.5 flex items-center gap-2.5">
            <Flame size={15} style={{ color:'var(--amber)' }} />
            <span className="font-mono font-bold text-sm" style={{ color:'var(--amber)' }}>{user?.streak || 0}</span>
            <span className="font-body text-sm" style={{ color:'var(--text-mid)' }}>day streak</span>
          </div>
          <Link to="/roadmap" className="btn btn-primary text-sm py-2.5 px-5">
            <Map size={15}/> Roadmap
          </Link>
        </div>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Trophy}       label="LEVEL"        value={user?.level||1}       sub={`${user?.xp||0} total XP`}       accentColor="#f9a825" delay={0} />
        <StatCard icon={CheckCircle}  label="COMPLETED"    value={stats?.completed||0}  sub="skills mastered"                  accentColor="#0ef6cc" delay={0.07} />
        <StatCard icon={Clock}        label="IN PROGRESS"  value={stats?.inProgress||0} sub="active skills"                    accentColor="#a78bfa" delay={0.14} />
        <StatCard icon={Zap}          label="NEXT LEVEL"   value={500-((user?.xp||0)%500)} sub={`to Level ${(user?.level||1)+1}`} accentColor="#f472b6" delay={0.21} />
      </div>

      {/* Middle row: orb + chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Progress orb panel */}
        <motion.div className="card card-glow-teal p-6 flex flex-col items-center"
          initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.2 }}>
          <p className="font-mono text-xs mb-4" style={{ color:'var(--text-lo)', letterSpacing:'.1em' }}>OVERALL COMPLETION</p>

          <div className="relative flex items-center justify-center mb-4">
            <DashboardOrb color="#0ef6cc" size={140} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="font-display font-extrabold text-4xl leading-none" style={{ color:'var(--teal)' }}>{completedPct}%</p>
                <p className="font-mono text-xs mt-1" style={{ color:'var(--text-lo)' }}>complete</p>
              </div>
            </div>
          </div>

          <div className="w-full">
            <ProgressBar value={xpPct} color="teal" label={`Level ${user?.level||1}`} />
            <p className="font-mono text-xs mt-2 text-right" style={{ color:'var(--text-lo)' }}>
              {500-((user?.xp||0)%500)} XP remaining
            </p>
          </div>
        </motion.div>

        {/* Weekly activity */}
        <motion.div className="card lg:col-span-2 p-6"
          initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.25 }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display font-bold text-lg">Weekly Activity</h3>
              <p className="font-body text-sm" style={{ color:'var(--text-mid)' }}>XP earned this week</p>
            </div>
            <div className="flex items-center gap-1.5 pill pill-teal">
              <TrendingUp size={11}/> +23%
            </div>
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <AreaChart data={WEEKLY} margin={{ left:-20, right:0 }}>
              <defs>
                <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ef6cc" stopOpacity={0.35}/>
                  <stop offset="95%" stopColor="#0ef6cc" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" axisLine={false} tickLine={false}
                tick={{ fill:'rgba(255,255,255,.3)', fontSize:12, fontFamily:'JetBrains Mono' }} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="xp" stroke="#0ef6cc" strokeWidth={2.5}
                fill="url(#xpGrad)" dot={false} activeDot={{ r:5, fill:'#0ef6cc', strokeWidth:0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Bottom row: roadmap + recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Active roadmap */}
        <motion.div className="card p-6" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-bold text-lg">Active Roadmap</h3>
            <Link to="/roadmap" className="flex items-center gap-1 font-body text-sm transition-colors"
              style={{ color:'var(--teal)' }}>
              View <ArrowRight size={14}/>
            </Link>
          </div>

          {roadmap ? (
            <>
              <div className="rounded-xl p-4 mb-4"
                style={{ background: roadmap.color+'12', border:`1px solid ${roadmap.color}28` }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{roadmap.icon}</span>
                  <div>
                    <p className="font-display font-bold">{roadmap.title}</p>
                    <p className="font-body text-xs mt-0.5" style={{ color:'var(--text-mid)' }}>
                      {roadmap.estimatedDuration} · {roadmap.difficulty}
                    </p>
                  </div>
                </div>
                <ProgressBar value={completedPct} color="teal" />
                <p className="font-mono text-xs mt-1.5" style={{ color:'var(--text-lo)' }}>{completedPct}% complete</p>
              </div>

              <div className="space-y-2">
                {roadmap.skills?.slice(0,4).map(({ skill, order }) => (
                  <div key={skill._id} className="flex items-center gap-3">
                    <span className="font-mono text-xs w-5 text-center flex-shrink-0" style={{ color:'var(--text-lo)' }}>{order}</span>
                    <span className="font-body text-sm flex-1" style={{ color:'var(--text-mid)' }}>{skill.skillName}</span>
                    <DifficultyBadge level={skill.difficulty} />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <EmptyState icon={Target} title="No roadmap selected"
              desc="Choose a career path to start your learning journey."
              action={<Link to="/career" className="btn btn-primary text-sm py-2 px-5">Choose Path <ArrowRight size={14}/></Link>} />
          )}
        </motion.div>

        {/* Recent activity */}
        <motion.div className="card p-6" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.35 }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-bold text-lg">Recent Activity</h3>
            <Link to="/progress" className="flex items-center gap-1 font-body text-sm" style={{ color:'var(--teal)' }}>
              All <ArrowRight size={14}/>
            </Link>
          </div>

          {recent.length > 0 ? (
            <div className="space-y-2">
              {recent.map(p => (
                <div key={p._id} className="flex items-center gap-3 p-3 rounded-xl transition-colors"
                  style={{ background:'rgba(255,255,255,.02)' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={p.status === 'completed'
                      ? { background:'rgba(14,246,204,.12)', border:'1px solid rgba(14,246,204,.2)' }
                      : { background:'rgba(167,139,250,.12)', border:'1px solid rgba(167,139,250,.2)' }}>
                    {p.status === 'completed'
                      ? <CheckCircle size={15} style={{ color:'var(--teal)' }}/>
                      : <Clock size={15} style={{ color:'#a78bfa' }}/>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body font-medium text-sm truncate">{p.skillId?.skillName}</p>
                    <p className="font-body text-xs truncate" style={{ color:'var(--text-lo)' }}>{p.skillId?.category}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold"
                    style={{ color: p.status==='completed' ? 'var(--teal)' : '#a78bfa' }}>
                    {p.completionPercentage}%
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon={Zap} title="No activity yet"
              desc="Start learning skills to see your activity here."
              action={<Link to="/roadmap" className="btn btn-ghost text-sm py-2 px-5">Browse Roadmap</Link>} />
          )}
        </motion.div>
      </div>
    </div>
  );
}
