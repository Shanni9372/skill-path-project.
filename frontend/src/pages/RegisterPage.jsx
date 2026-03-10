import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { Spinner } from '../components/ui/UIKit';

const CAREERS = [
  { value: 'Web Development',    emoji: '🌐', label: 'Web Development',    desc: 'Frontend, backend, full stack' },
  { value: 'Data Science',       emoji: '📊', label: 'Data Science',       desc: 'ML, AI, analytics' },
  { value: 'DevOps',             emoji: '⚙️',  label: 'DevOps',             desc: 'Cloud, CI/CD, infrastructure' },
  { value: 'Mobile Development', emoji: '📱', label: 'Mobile Dev',         desc: 'iOS, Android, cross-platform' },
  { value: 'Cybersecurity',      emoji: '🛡️', label: 'Cybersecurity',      desc: 'Security & ethical hacking' },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:'', email:'', password:'', careerGoal:'' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    try { await register(form.name, form.email, form.password, form.careerGoal); navigate('/dashboard'); }
    catch (err) { setError(err.response?.data?.message || 'Registration failed'); setStep(1); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative mesh-bg" style={{ background: 'var(--void)' }}>
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'rgba(124,58,237,.06)', filter: 'blur(100px)' }} />

      <motion.div className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background:'linear-gradient(135deg,rgba(14,246,204,.2),rgba(124,58,237,.25))', border:'1px solid rgba(14,246,204,.35)', boxShadow:'0 0 24px rgba(14,246,204,.2)' }}>
              🎯</div>
            <span className="font-display font-bold text-xl text-teal">SkillPath</span>
          </Link>
          <h1 className="font-display font-bold text-3xl mb-2">
            {step === 1 ? 'Create account' : 'Pick your path'}
          </h1>
          <p className="font-body text-sm" style={{ color: 'var(--text-mid)' }}>
            {step === 1 ? 'Start mapping your career' : 'Which direction are you headed?'}
          </p>
        </div>

        {/* Step dots */}
        <div className="flex items-center justify-center gap-3 mb-6">
          {[1, 2].map(s => (
            <div key={s} className="flex items-center gap-3">
              <motion.div
                className="w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold"
                animate={step >= s ? { background: 'var(--teal)', color: '#020408', boxShadow: '0 0 16px rgba(14,246,204,.5)' }
                                   : { background: 'rgba(255,255,255,.06)', color: 'rgba(255,255,255,.3)' }}
                transition={{ duration: 0.3 }}>
                {step > s ? <Check size={12} /> : s}
              </motion.div>
              {s < 2 && (
                <motion.div className="w-14 h-px"
                  animate={{ background: step >= 2 ? 'var(--teal)' : 'rgba(255,255,255,.1)' }}
                  transition={{ duration: 0.4 }} />
              )}
            </div>
          ))}
        </div>

        <div className="card p-8" style={{ border: '1px solid var(--border-hi)' }}>
          {error && (
            <motion.div className="rounded-xl px-4 py-3 font-body text-sm mb-5"
              style={{ background:'rgba(255,71,87,.1)', border:'1px solid rgba(255,71,87,.25)', color:'var(--crimson)' }}
              initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }}>
              {error}
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.form key="step1" onSubmit={e => { e.preventDefault(); setStep(2); }} className="space-y-5"
                initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}
                transition={{ duration: 0.25 }}>
                <div>
                  <label className="block font-body text-sm mb-2" style={{ color:'var(--text-mid)' }}>Full name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color:'var(--text-lo)' }} />
                    <input type="text" className="field pl-11" placeholder="Alex Johnson"
                      value={form.name} onChange={e => setForm(p=>({...p,name:e.target.value}))} required minLength={2} />
                  </div>
                </div>
                <div>
                  <label className="block font-body text-sm mb-2" style={{ color:'var(--text-mid)' }}>Email</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color:'var(--text-lo)' }} />
                    <input type="email" className="field pl-11" placeholder="you@example.com"
                      value={form.email} onChange={e => setForm(p=>({...p,email:e.target.value}))} required />
                  </div>
                </div>
                <div>
                  <label className="block font-body text-sm mb-2" style={{ color:'var(--text-mid)' }}>Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color:'var(--text-lo)' }} />
                    <input type={showPw?'text':'password'} className="field pl-11 pr-12" placeholder="Min. 6 characters"
                      value={form.password} onChange={e => setForm(p=>({...p,password:e.target.value}))} required minLength={6} />
                    <button type="button" onClick={() => setShowPw(v=>!v)}
                      className="absolute right-4 top-1/2 -translate-y-1/2" style={{ color:'var(--text-lo)' }}>
                      {showPw ? <EyeOff size={15}/> : <Eye size={15}/>}
                    </button>
                  </div>
                </div>
                <motion.button type="submit" className="btn btn-primary w-full py-3.5" whileTap={{ scale:0.97 }}>
                  Continue <ArrowRight size={16}/>
                </motion.button>
              </motion.form>
            ) : (
              <motion.form key="step2" onSubmit={handleSubmit} className="space-y-3"
                initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}
                transition={{ duration: 0.25 }}>
                {CAREERS.map(c => (
                  <motion.button key={c.value} type="button"
                    className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200"
                    style={form.careerGoal === c.value
                      ? { background:'rgba(14,246,204,.08)', border:'1px solid rgba(14,246,204,.3)', boxShadow:'0 0 20px rgba(14,246,204,.08)' }
                      : { background:'rgba(255,255,255,.03)', border:'1px solid var(--border)' }}
                    onClick={() => setForm(p=>({...p,careerGoal:c.value}))}
                    whileHover={{ y:-2 }} whileTap={{ scale:0.98 }}>
                    <span className="text-2xl">{c.emoji}</span>
                    <div className="flex-1">
                      <p className="font-body font-semibold text-sm" style={{ color:'var(--text-hi)' }}>{c.label}</p>
                      <p className="font-body text-xs mt-0.5" style={{ color:'var(--text-mid)' }}>{c.desc}</p>
                    </div>
                    {form.careerGoal === c.value && (
                      <div className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ background:'var(--teal)', color:'#020408' }}>
                        <Check size={11}/>
                      </div>
                    )}
                  </motion.button>
                ))}
                <div className="flex gap-3 pt-2">
                  <button type="button" className="btn btn-ghost flex-1" onClick={() => setStep(1)}>
                    <ArrowLeft size={16}/> Back
                  </button>
                  <motion.button type="submit" className="btn btn-primary flex-1" disabled={loading} whileTap={{ scale:0.97 }}>
                    {loading ? <Spinner size={18}/> : <><span>Launch</span><ArrowRight size={16}/></>}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="divider my-6" />
          <p className="text-center font-body text-sm" style={{ color:'var(--text-mid)' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold" style={{ color:'var(--teal)' }}>Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
