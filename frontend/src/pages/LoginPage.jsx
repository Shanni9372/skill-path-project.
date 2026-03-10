import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Spinner } from '../components/ui/UIKit';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handle = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    try { await login(form.email, form.password); navigate('/dashboard'); }
    catch (err) { setError(err.response?.data?.message || 'Login failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative mesh-bg" style={{ background: 'var(--void)' }}>
      {/* Glow blobs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'rgba(14,246,204,0.06)', filter: 'blur(80px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-60 h-60 rounded-full pointer-events-none"
        style={{ background: 'rgba(124,58,237,0.07)', filter: 'blur(80px)' }} />

      <motion.div className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }}>

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: 'linear-gradient(135deg,rgba(14,246,204,.2),rgba(124,58,237,.25))', border:'1px solid rgba(14,246,204,.35)', boxShadow:'0 0 24px rgba(14,246,204,.2)' }}>
              🎯
            </div>
            <span className="font-display font-bold text-xl text-teal">SkillPath</span>
          </Link>
          <h1 className="font-display font-bold text-3xl mb-2">Welcome back</h1>
          <p className="font-body text-sm" style={{ color: 'var(--text-mid)' }}>Continue your learning journey</p>
        </div>

        <div className="card p-8" style={{ border: '1px solid var(--border-hi)' }}>
          <form onSubmit={handle} className="space-y-5">
            {error && (
              <motion.div className="rounded-xl px-4 py-3 font-body text-sm"
                style={{ background: 'rgba(255,71,87,.1)', border: '1px solid rgba(255,71,87,.25)', color: 'var(--crimson)' }}
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
                {error}
              </motion.div>
            )}

            <div>
              <label className="block font-body text-sm mb-2" style={{ color: 'var(--text-mid)' }}>Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-lo)' }} />
                <input type="email" className="field pl-11" placeholder="you@example.com"
                  value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required />
              </div>
            </div>

            <div>
              <label className="block font-body text-sm mb-2" style={{ color: 'var(--text-mid)' }}>Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-lo)' }} />
                <input type={showPw ? 'text' : 'password'} className="field pl-11 pr-12"
                  placeholder="••••••••" value={form.password}
                  onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: 'var(--text-lo)' }}
                  onMouseEnter={e => e.currentTarget.style.color='var(--text-mid)'}
                  onMouseLeave={e => e.currentTarget.style.color='var(--text-lo)'}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <motion.button type="submit" className="btn btn-primary w-full py-3.5"
              disabled={loading} whileTap={{ scale: 0.97 }}>
              {loading ? <Spinner size={18} /> : <><span>Sign in</span><ArrowRight size={16} /></>}
            </motion.button>
          </form>

          <div className="divider my-6" />
          <p className="text-center font-body text-sm" style={{ color: 'var(--text-mid)' }}>
            No account?{' '}
            <Link to="/register" className="font-semibold transition-colors"
              style={{ color: 'var(--teal)' }}
              onMouseEnter={e => e.target.style.color='#64ffda'}
              onMouseLeave={e => e.target.style.color='var(--teal)'}>
              Create one free
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
