import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Clock, CheckCircle, Fingerprint } from 'lucide-react';

const CheckInOut = () => {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{currentTime}</h1>
        <p style={{ color: 'var(--text-muted)' }}>{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </header>

      <div className="card" style={{ padding: '3rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Dynamic Background Effect based on Status */}
        <div style={{ 
          position: 'absolute', inset: 0, 
          background: isCheckedIn ? 'radial-gradient(circle at center, rgba(16, 185, 129, 0.1) 0%, transparent 70%)' : 'radial-gradient(circle at center, rgba(99, 102, 241, 0.1) 0%, transparent 70%)',
          zIndex: 0, transition: 'var(--transition)'
        }} />

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
          
          <button 
            onClick={() => setIsCheckedIn(!isCheckedIn)}
            style={{
              width: '200px', height: '200px', borderRadius: '50%',
              background: isCheckedIn ? 'linear-gradient(135deg, var(--danger), #B91C1C)' : 'linear-gradient(135deg, var(--success), #059669)',
              border: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: '1rem', color: 'white',
              boxShadow: isCheckedIn ? '0 10px 30px rgba(239, 68, 68, 0.4)' : '0 10px 30px rgba(16, 185, 129, 0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
            onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Fingerprint size={64} style={{ opacity: 0.9 }} />
            <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
              {isCheckedIn ? 'Check Out' : 'Check In'}
            </span>
          </button>

          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', width: '100%' }}>
            <div style={{ flex: 1, padding: '1rem', background: 'var(--bg-dark)', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                <MapPin size={16} /> Location Fix
              </div>
              <p style={{ fontWeight: 600, color: 'var(--success)' }}>TechCorp HQ - Sector 4</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Accuracy: ±5 meters</p>
            </div>
            
            <div style={{ flex: 1, padding: '1rem', background: 'var(--bg-dark)', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                <Camera size={16} /> Identity Verification
              </div>
              {isCheckedIn ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: 600 }}>
                  <CheckCircle size={16} /> Verified
                </div>
              ) : (
                <div style={{ fontSize: '0.875rem', color: 'var(--warning)' }}>Requires photo on check-in</div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Shift Details (Only visible when checked in) */}
      {isCheckedIn && (
        <div className="card animate-fade-in" style={{ borderColor: 'var(--success)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--success)' }}>
            <Clock size={20} /> Active Shift Details
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Started At</p>
              <p style={{ fontWeight: 500 }}>08:00 AM</p>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Duration</p>
              <p style={{ fontWeight: 500 }}>4h 12m</p>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Scheduled End</p>
              <p style={{ fontWeight: 500 }}>04:00 PM</p>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Supervisor</p>
              <p style={{ fontWeight: 500 }}>Jane Doe</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckInOut;
