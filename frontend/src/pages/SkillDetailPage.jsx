import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { CheckCircle, Clock, ArrowLeft, Zap, BookOpen, ExternalLink } from 'lucide-react';
import { DifficultyBadge, ProgressBar, Spinner } from '../components/ui/UIKit';

export default function SkillDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [skill, setSkill] = useState(null);
  const [progress, setProgress] = useState(null);
  const [resources, setResources] = useState([]);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const load = async () => {
      const [s, pr, res] = await Promise.all([
        api.get(`/skills/${id}`),
        api.get('/progress/user'),
        api.get('/resources', { params: { skillId: id } }),
      ]);
      setSkill(s.data.skill);
      const p = pr.data.progress.find(p => p.skillId?._id === id || p.skillId === id);
      setProgress(p);
      setResources(res.data.resources);
    };
    load();
  }, [id]);

  const update = async status => {
    setUpdating(true);
    try {
      const { data } = await api.post('/progress/update', {
        skillId: id, status,
        completionPercentage: status==='completed'?100:50,
      });
      setProgress(data.progress);
    } finally { setUpdating(false); }
  };

  if (!skill) return (
    <div className="p-8 flex items-center justify-center">
      <Spinner size={32} />
    </div>
  );

  const status = progress?.status || 'not_started';

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <motion.button onClick={() => navigate(-1)}
        className="flex items-center gap-2 font-body text-sm mb-6 transition-colors"
        style={{ color:'var(--text-mid)' }}
        whileHover={{ x:-3 }}
        onMouseEnter={e => e.currentTarget.style.color='var(--text-hi)'}
        onMouseLeave={e => e.currentTarget.style.color='var(--text-mid)'}>
        <ArrowLeft size={16}/> Back
      </motion.button>

      <motion.div className="card p-7 mb-5"
        initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
        <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
          <div>
            <h1 className="font-display font-bold text-3xl mb-3">{skill.skillName}</h1>
            <div className="flex items-center flex-wrap gap-3">
              <DifficultyBadge level={skill.difficulty} />
              <span className="font-body text-sm" style={{ color:'var(--text-mid)' }}>{skill.category}</span>
              <span className="flex items-center gap-1.5 font-body text-sm" style={{ color:'var(--text-mid)' }}>
                <Clock size={13} style={{ color:'var(--teal)' }}/> ~{skill.estimatedHours}h
              </span>
              <span className="flex items-center gap-1.5 font-body text-sm" style={{ color:'var(--text-mid)' }}>
                <Zap size={13} style={{ color:'var(--amber)' }}/> +{skill.xpReward} XP
              </span>
            </div>
          </div>
          <div className={`px-4 py-2 rounded-xl font-body text-sm font-semibold`}
            style={status==='completed'
              ? { background:'rgba(14,246,204,.1)', border:'1px solid rgba(14,246,204,.3)', color:'var(--teal)' }
              : status==='in_progress'
              ? { background:'rgba(167,139,250,.1)', border:'1px solid rgba(167,139,250,.3)', color:'#a78bfa' }
              : { background:'rgba(255,255,255,.04)', border:'1px solid var(--border)', color:'var(--text-mid)' }}>
            {status.replace('_',' ')}
          </div>
        </div>

        <p className="font-body leading-relaxed mb-5" style={{ color:'var(--text-mid)' }}>{skill.description}</p>

        {skill.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {skill.tags.map(t => (
              <span key={t} className="font-mono text-xs px-3 py-1 rounded-lg"
                style={{ background:'rgba(255,255,255,.04)', color:'var(--text-lo)', border:'1px solid var(--border)' }}>
                #{t}
              </span>
            ))}
          </div>
        )}

        {status==='in_progress' && (
          <ProgressBar value={progress?.completionPercentage||0} color="teal" label="Progress" className="mb-6" />
        )}

        <div className="flex flex-wrap gap-3">
          {status !== 'in_progress' && status !== 'completed' && (
            <button className="btn btn-ghost flex items-center gap-2" onClick={() => update('in_progress')} disabled={updating}>
              {updating ? <Spinner size={14}/> : <><Clock size={15}/>Start Learning</>}
            </button>
          )}
          {status !== 'completed' && (
            <button className="btn btn-primary flex items-center gap-2" onClick={() => update('completed')} disabled={updating}>
              {updating ? <Spinner size={14}/> : <><CheckCircle size={15}/>Mark Complete</>}
            </button>
          )}
          {status === 'completed' && (
            <div className="flex items-center gap-2 font-body font-semibold" style={{ color:'var(--teal)' }}>
              <CheckCircle size={18}/> Mastered · +{skill.xpReward} XP earned
            </div>
          )}
        </div>
      </motion.div>

      {resources.length > 0 && (
        <motion.div className="card p-6"
          initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }}>
          <div className="flex items-center gap-2 mb-5">
            <BookOpen size={17} style={{ color:'var(--teal)' }}/>
            <h2 className="font-display font-bold text-lg">Learning Resources</h2>
          </div>
          <div className="space-y-3">
            {resources.map(r => (
              <a key={r._id} href={r.url} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl transition-all duration-200 group"
                style={{ background:'rgba(255,255,255,.03)', border:'1px solid var(--border)', textDecoration:'none' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-hi)'; e.currentTarget.style.background='rgba(255,255,255,.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.background='rgba(255,255,255,.03)'; }}>
                <div>
                  <p className="font-body font-medium text-sm transition-colors group-hover:text-[var(--teal)]">{r.title}</p>
                  <p className="font-body text-xs mt-0.5" style={{ color:'var(--text-lo)' }}>
                    {r.type}{r.isFree ? ' · Free' : ''}
                  </p>
                </div>
                <ExternalLink size={14} style={{ color:'var(--text-lo)', flexShrink:0 }}/>
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
