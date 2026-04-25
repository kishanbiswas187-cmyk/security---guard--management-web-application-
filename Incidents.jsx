import React, { useState } from 'react';
import { Plus, ListFilter, Upload, Image as ImageIcon, X } from 'lucide-react';

const mockIncidents = [
  { id: 'INC-001', title: 'Unauthorized Access Attempt', date: '2026-10-05', site: 'TechCorp HQ', severity: 'High', status: 'Open' },
  { id: 'INC-002', title: 'Broken Window in Lobby', date: '2026-10-04', site: 'Downtown Mall', severity: 'Medium', status: 'Resolved' },
  { id: 'INC-003', title: 'Suspicious Vehicle Loitering', date: '2026-10-02', site: 'Oceanview Estates', severity: 'Low', status: 'Investigating' },
];

const Incidents = () => {
  const [view, setView] = useState('list'); // 'list' or 'form'
  const [filter, setFilter] = useState('All');
  
  // Form State
  const [images, setImages] = useState([]);

  const handleImageUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      const newImage = URL.createObjectURL(e.target.files[0]);
      setImages([...images, newImage]);
    }
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const filteredIncidents = filter === 'All' ? mockIncidents : mockIncidents.filter(i => i.status === filter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: '0.25rem' }}>Incident Reports</h1>
          <p>Log, track, and manage security incidents.</p>
        </div>
        {view === 'list' ? (
          <button className="btn btn-primary" onClick={() => setView('form')}>
            <Plus size={18} /> Report Incident
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={() => setView('list')}>
            Back to List
          </button>
        )}
      </header>

      {view === 'list' ? (
        <div className="card animate-fade-in">
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ListFilter size={18} /> Filter Status:</span>
            {['All', 'Open', 'Investigating', 'Resolved'].map(f => (
              <button 
                key={f}
                className="badge"
                onClick={() => setFilter(f)}
                style={{ 
                  background: filter === f ? 'var(--brand)' : 'var(--bg-dark)', 
                  color: filter === f ? 'white' : 'var(--text-main)',
                  border: `1px solid ${filter === f ? 'var(--brand)' : 'var(--border)'}`,
                  cursor: 'pointer', padding: '0.4rem 1rem', fontSize: '0.875rem'
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Date</th>
                  <th>Site</th>
                  <th>Severity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredIncidents.map(inc => (
                  <tr key={inc.id} style={{ cursor: 'pointer' }}>
                    <td style={{ color: 'var(--brand)', fontWeight: 500 }}>{inc.id}</td>
                    <td style={{ fontWeight: 500, color: 'var(--text-main)' }}>{inc.title}</td>
                    <td>{inc.date}</td>
                    <td>{inc.site}</td>
                    <td>
                      <span style={{ 
                        color: inc.severity === 'High' ? 'var(--danger)' : inc.severity === 'Medium' ? 'var(--warning)' : 'var(--success)',
                        fontWeight: 600 
                      }}>
                        {inc.severity}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${
                        inc.status === 'Open' ? 'badge-danger' : 
                        inc.status === 'Resolved' ? 'badge-success' : 'badge-warning'
                      }`}>
                        {inc.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Mock */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem', gap: '0.5rem' }}>
            <button className="btn btn-secondary" disabled>Prev</button>
            <button className="btn btn-primary">1</button>
            <button className="btn btn-secondary">2</button>
            <button className="btn btn-secondary">Next</button>
          </div>
        </div>
      ) : (
        <div className="card animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Report New Incident</h2>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={e => { e.preventDefault(); setView('list'); }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Incident Title *</label>
                <input type="text" className="input" placeholder="E.g., Window broken in sector A" required />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Site *</label>
                <select className="input" required>
                  <option value="">Select a site...</option>
                  <option value="TechCorp HQ">TechCorp HQ</option>
                  <option value="Downtown Mall">Downtown Mall</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Severity</label>
                <select className="input">
                  <option value="Low">Low - Minor issue</option>
                  <option value="Medium">Medium - Requires attention</option>
                  <option value="High">High - Immediate response</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Date & Time</label>
                <input type="datetime-local" className="input" required />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Detailed Description *</label>
              <textarea className="input" rows="5" placeholder="Provide full details of the incident..." required style={{ resize: 'vertical' }}></textarea>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Evidence (Photos/Videos)</label>
              
              <div style={{ 
                border: '2px dashed var(--border)', borderRadius: '12px', padding: '2rem', 
                textAlign: 'center', backgroundColor: 'var(--bg-dark)', transition: 'var(--transition)' 
              }}>
                <ImageIcon size={32} color="var(--text-muted)" style={{ margin: '0 auto 1rem' }} />
                <p style={{ marginBottom: '1rem' }}>Drag and drop images here, or click to browse</p>
                <input 
                  type="file" id="fileUpload" style={{ display: 'none' }} 
                  accept="image/*" onChange={handleImageUpload} 
                />
                <button type="button" className="btn btn-secondary" onClick={() => document.getElementById('fileUpload').click()}>
                  <Upload size={18} /> Browse Files
                </button>
              </div>

              {/* Image Previews */}
              {images.length > 0 && (
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                  {images.map((src, index) => (
                    <div key={index} style={{ position: 'relative', width: '100px', height: '100px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                      <img src={src} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <button 
                        type="button" onClick={() => removeImage(index)}
                        style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(0,0,0,0.7)', border: 'none', color: 'white', borderRadius: '50%', padding: '2px', cursor: 'pointer' }}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setView('list')}>Cancel</button>
              <button type="submit" className="btn btn-primary">Submit Report</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Incidents;
