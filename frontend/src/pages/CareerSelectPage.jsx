import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { ArrowRight, Users, Clock, CheckCircle } from 'lucide-react';
import { DifficultyBadge, Skeleton, Spinner } from '../components/ui/UIKit';

const DIFF_COLORS = { Beginner:'#0ef6cc', Intermediate:'#f9a825', Advanced:'#ff4757' };

export default function CareerSelectPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [roadmaps, setRoadmaps] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    api.get('/roadmaps').then(({ data }) => {
      setRoadmaps(data.roadmaps);
      if (user?.activeRoadmap) {
        const active = data.roadmaps.find(r =>
          r._id === (user.activeRoadmap._id || user.activeRoadmap));
        if (active) setSelected(active);
      }
    }).finally(() => setLoading(false));
  }, [user]);

  const enroll = async () => {
    if (!selected) return;
    setEnrolling(true);
    try {
      await api.post(`/roadmaps/${selected._id}/enroll`);
      updateUser({ activeRoadmap: selected._id });
      navigate('/roadmap');
    } catch {} finally { setEnrolling(false); }
  };

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <motion.div className="mb-8" initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }}>
        <h1 className="font-display font-bold mb-2" style={{ fontSize:'clamp(1.6rem,3vw,2.4rem)' }}>
          Choose Your <span className="text-amber">Career Path</span>
        </h1>
        <p className="font-body text-sm" style={{ color:'var(--text-mid)' }}>
          Select a roadmap and we'll guide you step-by-step toward your goal.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-28">
        {loading ? (
          [...Array(5)].map((_,i) => <Skeleton key={i} h="h-64" rounded="rounded-2xl" />)
        ) : roadmaps.map((rm, i) => {
          const isSelected = selected?._id === rm._id;
          return (
            <motion.div key={rm._id}
              className="card relative overflow-hidden cursor-pointer"
              style={isSelected ? { border:`1px solid ${rm.color}`, boxShadow:`0 0 40px ${rm.color}25, 0 20px 60px rgba(0,0,0,.6)` } : {}}
              initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
              transition={{ delay: i * 0.07, duration:0.5 }}
              onClick={() => setSelected(isSelected ? null : rm)}
              whileHover={{ y:-5 }} whileTap={{ scale:0.98 }}>

              {/* Tinted bg overlay */}
              <div className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
                style={{ background:`radial-gradient(ellipse at 30% 20%, ${rm.color}12, transparent 65%)`, opacity: isSelected ? 1 : 0 }} />

              {isSelected && (
                <div className="absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background:rm.color, color:'#020408' }}>
                  <CheckCircle size={14}/>
                </div>
              )}

              <div className="relative p-6">
                <span className="text-4xl block mb-3">{rm.icon}</span>
                <h3 className="font-display font-bold text-lg mb-1">{rm.title}</h3>
                <p className="font-body text-sm leading-relaxed mb-4" style={{ color:'var(--text-mid)' }}>
                  {rm.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <DifficultyBadge level={rm.difficulty} />
                  <span className="pill pill-neutral flex items-center gap-1">
                    <Clock size={9}/> {rm.estimatedDuration}
                  </span>
                  <span className="pill pill-neutral flex items-center gap-1">
                    <Users size={9}/> {rm.enrolledCount}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {rm.skills?.slice(0,4).map(({ skill }) => (
                    <span key={skill._id} className="font-mono text-xs px-2 py-0.5 rounded-lg"
                      style={{ background:'rgba(255,255,255,.05)', color:'var(--text-lo)' }}>
                      {skill.skillName}
                    </span>
                  ))}
                  {rm.skills?.length > 4 && (
                    <span className="font-mono text-xs" style={{ color:'var(--text-lo)' }}>+{rm.skills.length-4}</span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Floating enroll bar */}
      <AnimatePresence>
        {selected && (
          <motion.div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
            initial={{ y:80, opacity:0 }} animate={{ y:0, opacity:1 }} exit={{ y:80, opacity:0 }}
            transition={{ type:'spring', damping:22, stiffness:200 }}>
            <div className="card flex items-center gap-6 px-6 py-4"
              style={{ border:'1px solid var(--border-hi)', boxShadow:'0 20px 60px rgba(0,0,0,.7), 0 0 40px rgba(14,246,204,.1)' }}>
              <div>
                <p className="font-display font-bold text-sm">{selected.title}</p>
                <p className="font-mono text-xs" style={{ color:'var(--text-mid)' }}>
                  {selected.skills?.length} skills · {selected.estimatedDuration}
                </p>
              </div>
              <motion.button className="btn btn-primary text-sm py-2.5 px-5"
                onClick={enroll} disabled={enrolling} whileTap={{ scale:0.96 }}>
                {enrolling ? <Spinner size={16}/> : <><span>Enroll Now</span><ArrowRight size={14}/></>}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
