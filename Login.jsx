import React, { useState } from 'react';
import { Shield, EyeOff, Eye, User, Lock, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setAuth, setRole }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('admin');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate validation and login
    setRole(selectedRole);
    setAuth(true);
    navigate('/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'url("https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80") center/cover no-repeat',
      position: 'relative'
    }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'var(--bg-darkest)', opacity: 0.85, backdropFilter: 'blur(8px)' }}></div>
      
      <div className="card animate-fade-in" style={{ 
        position: 'relative', 
        zIndex: 1, 
        width: '100%', 
        maxWidth: '440px',
        padding: '2.5rem',
        background: 'rgba(31, 41, 55, 0.4)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ 
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '64px', height: '64px', borderRadius: '16px',
            background: 'linear-gradient(135deg, var(--brand), var(--primary))',
            marginBottom: '1rem', boxShadow: '0 10px 25px rgba(99, 102, 241, 0.4)'
          }}>
            <Shield size={36} color="white" />
          </div>
          <h1 style={{ marginBottom: '0.5rem' }}>Welcome to SecuriCore</h1>
          <p style={{ color: 'var(--text-muted)' }}>{isLogin ? 'Sign in to access your dashboard' : 'Create an account to get started'}</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {!isLogin && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input type="text" className="input" placeholder="John Doe" style={{ paddingLeft: '2.75rem' }} required />
              </div>
            </div>
          )}
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input type="email" className="input" placeholder="john@example.com" style={{ paddingLeft: '2.75rem' }} required />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input type={showPassword ? "text" : "password"} className="input" placeholder="••••••••" style={{ paddingLeft: '2.75rem' }} required />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>Select Role</label>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <label style={{
                  flex: 1, padding: '0.875rem', borderRadius: '8px', border: '1px solid var(--border)',
                  cursor: 'pointer', textAlign: 'center', transition: 'var(--transition)',
                  background: selectedRole === 'admin' ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-dark)',
                  borderColor: selectedRole === 'admin' ? 'var(--brand)' : 'var(--border)'
                }}>
                  <input type="radio" name="role" value="admin" checked={selectedRole === 'admin'} onChange={() => setSelectedRole('admin')} style={{ display: 'none' }} />
                  <span style={{ fontWeight: 500 }}>Admin</span>
                </label>
                <label style={{
                  flex: 1, padding: '0.875rem', borderRadius: '8px', border: '1px solid var(--border)',
                  cursor: 'pointer', textAlign: 'center', transition: 'var(--transition)',
                  background: selectedRole === 'guard' ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-dark)',
                  borderColor: selectedRole === 'guard' ? 'var(--brand)' : 'var(--border)'
                }}>
                  <input type="radio" name="role" value="guard" checked={selectedRole === 'guard'} onChange={() => setSelectedRole('guard')} style={{ display: 'none' }} />
                  <span style={{ fontWeight: 500 }}>Guard</span>
                </label>
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', padding: '0.875rem' }}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            type="button" 
            onClick={() => setIsLogin(!isLogin)}
            style={{ background: 'none', border: 'none', color: 'var(--brand)', cursor: 'pointer', fontWeight: 600 }}
          >
            {isLogin ? 'Register' : 'Sign In'}
          </button>
        </p>

        {isLogin && (
          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Demo: Click 'Sign In' to enter Dashboard</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
