import React from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const Calendar = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = Array.from({ length: 35 }, (_, i) => i - 2); // Sample dates mock
  
  const shifts = [
    { date: 2, title: 'Morning - TechCorp', guard: 'John D.', type: 'normal' },
    { date: 5, title: 'Night - Mall', guard: 'Sarah W.', type: 'conflict' },
    { date: 15, title: 'Day - Oceanview', guard: 'Mike R.', type: 'normal' },
    { date: 18, title: 'Evening - TechCorp', guard: 'Alice S.', type: 'normal' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '0.25rem' }}>Shift Calendar</h1>
          <p>Schedule guards and manage site assignments.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} /> Assign Shift
        </button>
      </header>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem' }}>October 2026</h2>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.5rem' }}><ChevronLeft size={18} /></button>
            <button className="btn btn-secondary" style={{ padding: '0.5rem' }}><ChevronRight size={18} /></button>
          </div>
        </div>

        <div style={{ 
          display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', 
          backgroundColor: 'var(--border)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' 
        }}>
          {days.map(day => (
            <div key={day} style={{ 
              backgroundColor: 'rgba(17, 24, 39, 0.8)', padding: '0.75rem', textAlign: 'center', 
              fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)' 
            }}>
              {day}
            </div>
          ))}
          
          {dates.map((date, index) => {
            const isCurrentMonth = date > 0 && date <= 31;
            const dayShifts = shifts.filter(s => s.date === date);
            
            return (
              <div key={index} style={{ 
                minHeight: '120px', backgroundColor: isCurrentMonth ? 'var(--bg-card)' : 'rgba(31, 41, 55, 0.4)', 
                padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem',
                transition: 'var(--transition)', cursor: 'pointer'
              }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = 'rgba(55, 65, 81, 0.5)'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = isCurrentMonth ? 'var(--bg-card)' : 'rgba(31, 41, 55, 0.4)'}
              >
                <div style={{ 
                  textAlign: 'right', fontSize: '0.875rem', 
                  color: isCurrentMonth ? 'var(--text-main)' : 'var(--border)',
                  fontWeight: date === new Date().getDate() ? 700 : 400
                }}>
                  {date > 0 && date <= 31 ? date : ''}
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.5rem' }}>
                  {dayShifts.map((shift, i) => (
                    <div key={i} style={{ 
                      fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '4px',
                      backgroundColor: shift.type === 'conflict' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                      color: shift.type === 'conflict' ? 'var(--danger)' : 'var(--brand)',
                      borderLeft: `2px solid ${shift.type === 'conflict' ? 'var(--danger)' : 'var(--brand)'}`,
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                    }} title={`${shift.title} - ${shift.guard}`}>
                      <strong>{shift.guard}</strong>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
