import React from 'react';
import { Users, Clock, AlertTriangle, Building, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', incidents: 4, checks: 24 },
  { name: 'Tue', incidents: 3, checks: 28 },
  { name: 'Wed', incidents: 2, checks: 30 },
  { name: 'Thu', incidents: 7, checks: 26 },
  { name: 'Fri', incidents: 1, checks: 35 },
  { name: 'Sat', incidents: 5, checks: 40 },
  { name: 'Sun', incidents: 2, checks: 32 },
];

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>{title}</p>
        <h3 style={{ fontSize: '2rem', marginTop: '0.25rem', color: 'var(--text-main)' }}>{value}</h3>
      </div>
      <div style={{ 
        width: '48px', height: '48px', borderRadius: '12px', 
        backgroundColor: `rgba(var(--${color}-rgb, 99, 102, 241), 0.1)`, 
        display: 'flex', alignItems: 'center', justifyContent: 'center' 
      }}>
        <Icon size={24} style={{ color: `var(--${color}, var(--brand))` }} />
      </div>
    </div>
    {trend && (
      <div style={{ fontSize: '0.875rem', color: trend > 0 ? 'var(--danger)' : 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
        <span>{trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%</span>
        <span style={{ color: 'var(--text-muted)' }}>from last week</span>
      </div>
    )}
  </div>
);

const Dashboard = ({ role }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>
        <button className="btn btn-primary">
          <ShieldCheck size={18} /> Generate Report
        </button>
      </header>

      {/* Role specific view */}
      {role === 'admin' ? (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            <StatCard title="Active Guards" value="124" icon={Users} color="brand" trend={5} />
            <StatCard title="Sites Monitored" value="18" icon={Building} color="primary" />
            <StatCard title="Incidents Today" value="3" icon={AlertTriangle} color="danger" trend={-12} />
            <StatCard title="Missed Check-ins" value="1" icon={Clock} color="warning" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '1.5rem' }}>
            <div className="card">
              <h3 style={{ marginBottom: '1.5rem' }}>Weekly Activity Check-ins vs Incidents</h3>
              <div style={{ height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorChecks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorIncidents" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--danger)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--danger)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border)', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="checks" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorChecks)" />
                    <Area type="monotone" dataKey="incidents" stroke="var(--danger)" strokeWidth={3} fillOpacity={1} fill="url(#colorIncidents)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: '1.5rem' }}>Recent Activity Feed</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { text: 'Guard Mike started shift at Site Alpha', time: '10 min ago', color: 'primary' },
                  { text: 'Incident reported at TechCorp Hq', time: '45 min ago', color: 'danger' },
                  { text: 'Missed scan at Building 4 perimeter', time: '1 hr ago', color: 'warning' },
                  { text: 'Guard Sarah completed patrol', time: '2 hrs ago', color: 'success' },
                  { text: 'New site contract activated', time: '5 hrs ago', color: 'brand' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ marginTop: '4px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: `var(--${item.color})`, flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-main)', lineHeight: 1.4 }}>{item.text}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Guard View */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="card" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(16, 185, 129, 0.05))', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ color: 'var(--success)' }}>On Shift</h2>
                  <p style={{ marginTop: '0.5rem' }}>Current Site: <strong>TechCorp HQ</strong></p>
                  <p style={{ fontSize: '0.875rem' }}>Started at 08:00 AM</p>
                </div>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Clock size={30} color="var(--success)" />
                </div>
              </div>
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                <button className="btn btn-primary" style={{ flex: 1, background: 'var(--danger)' }}>End Shift</button>
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Upcoming Patrols</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['Perimeter Check (10:00 AM)', 'Lobby Scan (11:30 AM)', 'Server Room (01:00 PM)'].map((task, i) => (
                  <div key={i} style={{ display: 'flex', padding: '0.75rem', background: 'var(--bg-dark)', borderRadius: '8px', border: '1px solid var(--border)', alignItems: 'center', gap: '1rem' }}>
                    <input type="checkbox" style={{ width: '18px', height: '18px' }} />
                    <span style={{ fontSize: '0.875rem' }}>{task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
