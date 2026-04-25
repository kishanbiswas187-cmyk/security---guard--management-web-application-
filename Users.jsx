import React, { useState } from 'react';
import { Search, UserPlus, Edit2, ShieldAlert } from 'lucide-react';

const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', sites: ['All Sites'] },
  { id: 2, name: 'Alice Smith', email: 'alice@example.com', role: 'guard', sites: ['TechCorp HQ', 'Downtown Mall'] },
  { id: 3, name: 'Mike Ross', email: 'mike@example.com', role: 'guard', sites: ['Oceanview Estates'] },
  { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'guard', sites: ['TechCorp HQ'] },
];

const Users = () => {
  const [users, setUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ marginBottom: '0.25rem' }}>User Management</h1>
          <p>Control access, roles, and site assignments.</p>
        </div>
        <button className="btn btn-primary" style={{ flexShrink: 0 }}>
          <UserPlus size={18} /> Invite User
        </button>
      </header>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '300px' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              className="input" 
              placeholder="Search users..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '2.75rem' }} 
            />
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>User Details</th>
                <th>Role</th>
                <th>Assigned Sites</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ 
                        width: '40px', height: '40px', borderRadius: '50%', 
                        background: user.role === 'admin' ? 'linear-gradient(135deg, var(--brand), var(--primary))' : 'var(--bg-dark)',
                        border: '1px solid var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 600, color: 'white'
                      }}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500, color: 'var(--text-main)' }}>{user.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${user.role === 'admin' ? 'badge-primary' : 'badge-secondary'}`} style={{ 
                      background: user.role === 'admin' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(156, 163, 175, 0.2)',
                      color: user.role === 'admin' ? 'var(--brand)' : 'var(--text-muted)',
                      border: `1px solid ${user.role === 'admin' ? 'rgba(99, 102, 241, 0.5)' : 'rgba(156, 163, 175, 0.5)'}`
                    }}>
                      {user.role.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {user.sites.map(site => (
                        <span key={site} style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: 'var(--bg-dark)', borderRadius: '4px', border: '1px solid var(--border)' }}>
                          {site}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-success">Active</span>
                  </td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '0.4rem', marginRight: '0.5rem' }}><Edit2 size={16} /></button>
                    {user.role !== 'admin' && (
                      <button className="btn btn-secondary" style={{ padding: '0.4rem', color: 'var(--warning)' }}><ShieldAlert size={16} /></button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
