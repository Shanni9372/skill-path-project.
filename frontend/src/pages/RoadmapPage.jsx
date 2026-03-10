import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import SkillGalaxy from '../components/3d/SkillGalaxy';
import { CheckCircle, Clock, Circle, ArrowRight, Globe, Layers, X, Zap, BookOpen, Target } from 'lucide-react';
import { DifficultyBadge, ProgressBar, EmptyState, Spinner } from '../components/ui/UIKit';

const STATUS = {
  completed:   { icon: CheckCircle, color:'#0ef6cc',  label:'Completed',   cls:'rgba(14,246,204,.1)'  },
  in_progress: { icon: Clock,       color:'#a78bfa',  label:'In Progress', cls:'rgba(167,139,250,.1)' },
  not_started: { icon: Circle,      color:'rgba(255,255,255,.2)', label:'Not Started', cls:'transparent' },
};

function Inspector({ skill, progress, onClose, onUpdate }) {
  const [busy, setBusy] = useState(false);
  const status = progress?.status || 'not_started';

  const update = async s => {
    setBusy(true);
    try { await onUpdate(skill._id, s); } finally { setBusy(false); }
  };

  return (
    <motion.div className="card h-fit sticky top-6 p-6"
      style={{ border:'1px solid var(--border-hi)' }}
      initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:20 }}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-xl mb-2">{skill.skillName}</h3>
          <DifficultyBadge level={skill.difficulty} />
        </div>
        <button className="w-8 h-8 card flex items-center justify-center hover:border-[var(--border-hi)] transition-colors"
          onClick={onClose}><X size={14}/></button>
      </div>

      <p className="font-body text-sm leading-relaxed mb-5" style={{ color:'var(--text-mid)' }}>{skill.description}</p>

      <div className="flex items-center gap-5 mb-5">
        <div className="flex items-center gap-1.5 font-body text-sm" style={{ color:'var(--text-mid)' }}>
          <Clock size={13} style={{ color:'var(--teal)' }}/> ~{skill.estimatedHours}h
        </div>
        <div className="flex items-center gap-1.5 font-body text-sm" style={{ color:'var(--text-mid)' }}>
          <Zap size={13} style={{ color:'var(--amber)' }}/> +{skill.xpReward} XP
        </div>
      </div>

      {skill.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-5">
          {skill.tags.map(t => (
            <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-lg"
              style={{ background:'rgba(255,255,255,.04)', color:'var(--text-lo)', border:'1px solid var(--border)' }}>#{t}</span>
          ))}
        </div>
      )}

      <p className="font-mono text-xs mb-3" style={{ color:'var(--text-lo)', letterSpacing:'.08em' }}>UPDATE STATUS</p>
      <div className="space-y-2 mb-5">
        {Object.entries(STATUS).map(([s, cfg]) => (
          <button key={s} onClick={() => update(s)} disabled={busy || status===s}
            className="w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 font-body text-sm"
            style={status===s
              ? { background:cfg.cls, border:`1px solid ${cfg.color}40`, color:cfg.color }
              : { background:'rgba(255,255,255,.03)', border:'1px solid var(--border)', color:'var(--text-mid)' }}>
            <cfg.icon size={15} style={{ color:cfg.color }}/>
            <span className="flex-1 text-left">{cfg.label}</span>
            {status===s && <span className="font-mono text-xs opacity-50">current</span>}
          </button>
        ))}
      </div>

      <Link to={`/resources?skill=${skill._id}`} className="btn btn-ghost w-full text-sm py-2.5">
        <BookOpen size={14}/> Learning Resources
      </Link>
    </motion.div>
  );
}

function Timeline({ skills, progressMap, onSelect, selected }) {
  return (
    <div className="relative pl-10">
      <div className="absolute left-4 top-0 bottom-0 w-px"
        style={{ background:'linear-gradient(to bottom, var(--teal), rgba(14,246,204,.1), transparent)' }} />

      <div className="space-y-3">
        {skills.map(({ skill, order, isRequired }, i) => {
          const p = progressMap[skill._id];
          const status = p?.status || 'not_started';
          const cfg = STATUS[status];
          const isSelected = selected?._id === skill._id;

          return (
            <motion.div key={skill._id} className="relative cursor-pointer"
              initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0 }}
              transition={{ delay: i*0.05 }} onClick={() => onSelect(isSelected ? null : skill)}>

              {/* Timeline dot */}
              <div className="absolute -left-7 top-5 w-4 h-4 rounded-full flex items-center justify-center"
                style={{
                  border: `2px solid ${status==='completed' ? '#0ef6cc' : status==='in_progress' ? '#a78bfa' : 'rgba(255,255,255,.15)'}`,
                  background: status==='completed' ? '#0ef6cc' : status==='in_progress' ? 'rgba(167,139,250,.2)' : 'var(--surface)',
                }}>
                {status==='completed' && <div className="w-1.5 h-1.5 rounded-full bg-[#020408]"/>}
                {status==='in_progress' && (
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-[#a78bfa]"
                    animate={{ scale:[1,1.5,1] }} transition={{ duration:1.5, repeat:Infinity }}/>
                )}
              </div>

              {/* Card */}
              <div className="card transition-all duration-200 p-4"
                style={isSelected ? { borderColor:'rgba(14,246,204,.3)', background:'rgba(14,246,204,.04)', boxShadow:'0 0 24px rgba(14,246,204,.08)' } : {}}>
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-mono text-xs" style={{ color:'var(--text-lo)' }}>#{order}</span>
                      <p className="font-body font-semibold text-sm truncate">{skill.skillName}</p>
                      {!isRequired && <span className="pill pill-neutral text-xs">optional</span>}
                    </div>
                    <p className="font-body text-xs" style={{ color:'var(--text-lo)' }}>
                      {skill.category} · {skill.estimatedHours}h
                    </p>
                    {status==='in_progress' && p?.completionPercentage > 0 && (
                      <ProgressBar value={p.completionPercentage} color="teal" showPct={false} className="mt-2" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                    <cfg.icon size={15} style={{ color:cfg.color }}/>
                    <DifficultyBadge level={skill.difficulty}/>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function RoadmapPage() {
  const { user } = useAuth();
  const { id } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [progressMap, setProgressMap] = useState({});
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState('galaxy');
  const [loading, setLoading] = useState(true);

  const roadmapId = id || user?.activeRoadmap?._id || user?.activeRoadmap;

  useEffect(() => {
    if (!roadmapId) { setLoading(false); return; }
    const load = async () => {
      try {
        const [r1, r2] = await Promise.all([
          api.get(`/roadmaps/${roadmapId}`),
          api.get(`/progress/roadmap/${roadmapId}`),
        ]);
        setRoadmap(r1.data.roadmap);
        const pm = {};
        r2.data.progress.forEach(p => { pm[p.skillId._id] = p; });
        setProgressMap(pm);
      } catch {} finally { setLoading(false); }
    };
    load();
  }, [roadmapId]);

  const updateProgress = async (skillId, status) => {
    const { data } = await api.post('/progress/update', {
      skillId, roadmapId, status,
      completionPercentage: status==='completed'?100:status==='in_progress'?50:0,
    });
    setProgressMap(p => ({ ...p, [skillId]: data.progress }));
  };

  const allSkills = roadmap?.skills?.map(s => s.skill) || [];
  const completed = Object.values(progressMap).filter(p=>p.status==='completed').length;
  const total = roadmap?.skills?.length || 0;
  const pct = total > 0 ? Math.round((completed/total)*100) : 0;

  if (!roadmapId) return (
    <div className="p-8">
      <EmptyState icon={Target} title="No roadmap selected"
        desc="Choose a career path to unlock your personalized roadmap."
        action={<Link to="/career" className="btn btn-primary">Choose Path <ArrowRight size={15}/></Link>} />
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="px-6 lg:px-8 py-4 flex-shrink-0" style={{ borderBottom:'1px solid var(--border)', background:'rgba(6,12,20,.6)', backdropFilter:'blur(12px)' }}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {roadmap ? (
            <div className="flex items-center gap-4">
              <span className="text-3xl">{roadmap.icon}</span>
              <div>
                <h1 className="font-display font-bold text-xl">{roadmap.title}</h1>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-2">
                    <div style={{ width:120 }}><ProgressBar value={pct} color="teal" showPct={false} /></div>
                    <span className="font-mono text-xs" style={{ color:'var(--text-mid)' }}>{pct}% ({completed}/{total})</span>
                  </div>
                </div>
              </div>
            </div>
          ) : <div className="h-8 w-64 shimmer rounded-xl" />}

          {/* View toggle */}
          <div className="card p-1 flex gap-1 w-fit" style={{ padding:'4px' }}>
            {[{ id:'galaxy', icon:Globe, label:'Galaxy' }, { id:'timeline', icon:Layers, label:'Timeline' }].map(v => (
              <button key={v.id} onClick={() => setView(v.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200"
                style={view===v.id
                  ? { background:'rgba(14,246,204,.12)', color:'var(--teal)', border:'1px solid rgba(14,246,204,.25)' }
                  : { color:'var(--text-mid)' }}>
                <v.icon size={13}/> {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        <div className={`flex-1 overflow-auto ${selected ? 'lg:flex-none lg:w-2/3' : ''}`}>
          {view==='galaxy' ? (
            <div className="h-full min-h-[500px]">
              {!loading && <SkillGalaxy skills={allSkills} progressMap={progressMap}
                onSelectSkill={setSelected} selectedSkill={selected} />}
            </div>
          ) : (
            <div className="p-6 lg:p-8">
              {roadmap && <Timeline skills={roadmap.skills} progressMap={progressMap}
                onSelect={setSelected} selected={selected} />}
            </div>
          )}
        </div>

        {/* Desktop inspector */}
        <AnimatePresence>
          {selected && (
            <div className="hidden lg:block w-80 xl:w-96 flex-shrink-0 p-6 overflow-y-auto"
              style={{ borderLeft:'1px solid var(--border)' }}>
              <Inspector skill={selected} progress={progressMap[selected._id]}
                onClose={() => setSelected(null)} onUpdate={updateProgress} />
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile inspector */}
      <AnimatePresence>
        {selected && (
          <motion.div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-4 max-h-[70vh] overflow-y-auto rounded-t-3xl"
            style={{ background:'var(--surface)', borderTop:'1px solid var(--border-hi)', backdropFilter:'blur(20px)' }}
            initial={{ y:'100%' }} animate={{ y:0 }} exit={{ y:'100%' }}
            transition={{ type:'spring', damping:26 }}>
            <Inspector skill={selected} progress={progressMap[selected._id]}
              onClose={() => setSelected(null)} onUpdate={updateProgress} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
