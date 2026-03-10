import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { ExternalLink, BookOpen, Video, FileText, Globe, Book, Wrench } from 'lucide-react';
import { Skeleton, EmptyState } from '../components/ui/UIKit';

const TYPE_CFG = {
  Video:         { icon: Video,    color:'#ff4757' },
  Course:        { icon: BookOpen, color:'#a78bfa' },
  Documentation: { icon: FileText, color:'#0ef6cc' },
  Article:       { icon: Globe,    color:'#0ef6cc' },
  Book:          { icon: Book,     color:'#f9a825' },
  Tool:          { icon: Wrench,   color:'#f472b6' },
  Other:         { icon: Globe,    color:'#6b7280' },
};

export default function ResourcesPage() {
  const [params] = useSearchParams();
  const skillIdParam = params.get('skill');
  const [resources, setResources] = useState([]);
  const [skills, setSkills] = useState([]);
  const [skillId, setSkillId] = useState(skillIdParam || '');
  const [type, setType] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const q = {};
      if (skillId) q.skillId = skillId;
      if (type) q.type = type;
      const [r1, r2] = await Promise.all([
        api.get('/resources', { params: q }),
        api.get('/skills'),
      ]);
      setResources(r1.data.resources);
      setSkills(r2.data.skills);
      setLoading(false);
    };
    fetch();
  }, [skillId, type]);

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <motion.div className="mb-8" initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }}>
        <h1 className="font-display font-bold mb-2" style={{ fontSize:'clamp(1.6rem,3vw,2.4rem)' }}>
          Learning <span className="text-amber">Resources</span>
        </h1>
        <p className="font-body text-sm" style={{ color:'var(--text-mid)' }}>Curated materials for every skill in your roadmap.</p>
      </motion.div>

      {/* Filters */}
      <motion.div className="card p-5 mb-7 flex flex-wrap gap-5"
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.1 }}>
        <div className="flex-1 min-w-52">
          <label className="font-mono text-xs block mb-2" style={{ color:'var(--text-lo)', letterSpacing:'.08em' }}>SKILL</label>
          <select className="field text-sm" value={skillId} onChange={e => setSkillId(e.target.value)}>
            <option value="">All Skills</option>
            {skills.map(s => <option key={s._id} value={s._id}>{s.skillName}</option>)}
          </select>
        </div>
        <div>
          <label className="font-mono text-xs block mb-2" style={{ color:'var(--text-lo)', letterSpacing:'.08em' }}>TYPE</label>
          <div className="flex flex-wrap gap-2">
            <button
              className="font-mono text-xs px-3 py-2 rounded-lg transition-all duration-200"
              style={type==='' ? { background:'rgba(14,246,204,.12)', color:'var(--teal)', border:'1px solid rgba(14,246,204,.25)' } : { background:'rgba(255,255,255,.04)', color:'var(--text-mid)', border:'1px solid var(--border)' }}
              onClick={() => setType('')}>All</button>
            {Object.entries(TYPE_CFG).map(([t, cfg]) => {
              const active = type===t;
              return (
                <button key={t}
                  className="font-mono text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 transition-all duration-200"
                  style={active ? { background:cfg.color+'18', color:cfg.color, border:`1px solid ${cfg.color}40` }
                                : { background:'rgba(255,255,255,.04)', color:'var(--text-mid)', border:'1px solid var(--border)' }}
                  onClick={() => setType(active ? '' : t)}>
                  <cfg.icon size={11}/>{t}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_,i) => <Skeleton key={i} h="h-44" rounded="rounded-2xl" />)}
        </div>
      ) : resources.length === 0 ? (
        <EmptyState icon={BookOpen} title="No resources found" desc="Try a different filter or skill selection." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {resources.map((r, i) => {
            const cfg = TYPE_CFG[r.type] || TYPE_CFG.Other;
            const TIcon = cfg.icon;
            return (
              <motion.a key={r._id} href={r.url} target="_blank" rel="noopener noreferrer"
                className="card flex flex-col gap-4 p-5 group"
                initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
                transition={{ delay: i*0.05 }}
                whileHover={{ y:-5 }}
                style={{ textDecoration:'none' }}>
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background:cfg.color+'15', border:`1px solid ${cfg.color}30` }}>
                    <TIcon size={20} style={{ color:cfg.color }} />
                  </div>
                  <div className="flex items-center gap-2">
                    {r.isFree && <span className="pill pill-teal">Free</span>}
                    <ExternalLink size={13} style={{ color:'var(--text-lo)', transition:'color .2s' }}
                      className="group-hover:text-[var(--teal)]" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-sm mb-1 transition-colors group-hover:text-[var(--teal)]">
                    {r.title}
                  </h3>
                  {r.description && (
                    <p className="font-body text-xs leading-relaxed" style={{ color:'var(--text-mid)' }}>{r.description}</p>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-xs" style={{ color:'var(--text-lo)' }}>{r.skillId?.skillName}</span>
                  <span className="font-mono text-xs" style={{ color:cfg.color+'99' }}>{r.type}</span>
                </div>
              </motion.a>
            );
          })}
        </div>
      )}
    </div>
  );
}
