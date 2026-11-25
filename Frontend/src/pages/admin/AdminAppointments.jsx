import { useState } from 'react';
import { Search, X, Filter } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { appointments as initialApts } from '../../data/dummyData';

const STATUS_OPTS = ['All', 'confirmed', 'pending', 'completed', 'cancelled'];

export default function AdminAppointments() {
  const [apts, setApts] = useState(initialApts);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewApt, setViewApt] = useState(null);

  const filtered = apts.filter((a) => {
    const matchSearch =
      a.patientName.toLowerCase().includes(search.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const changeStatus = (id, newStatus) => {
    setApts((prev) => prev.map((a) => a.id === id ? { ...a, status: newStatus } : a));
    if (viewApt?.id === id) setViewApt((v) => ({ ...v, status: newStatus }));
  };

  const counts = {
    confirmed: apts.filter((a) => a.status === 'confirmed').length,
    pending: apts.filter((a) => a.status === 'pending').length,
    completed: apts.filter((a) => a.status === 'completed').length,
    cancelled: apts.filter((a) => a.status === 'cancelled').length,
  };

  return (
    <div>
      <PageHeader
        title="Appointments"
        subtitle="System-wide appointment management and status control"
      />

      {/* Summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Confirmed', count: counts.confirmed, color: 'var(--primary)' },
          { label: 'Pending', count: counts.pending, color: 'var(--warning)' },
          { label: 'Completed', count: counts.completed, color: '#2563eb' },
          { label: 'Cancelled', count: counts.cancelled, color: 'var(--danger)' },
        ].map(({ label, count, color }) => (
          <div key={label} className="card" style={{ padding: '14px 18px', textAlign: 'center' }}>
            <div style={{ fontWeight: 700, fontSize: 24, color }}>{count}</div>
            <div style={{ fontSize: 12, color: 'var(--secondary)', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--secondary)' }} />
          <input
            type="text"
            className="input-field"
            style={{ paddingLeft: 36 }}
            placeholder="Search by patient, doctor or ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="tab-bar" style={{ margin: 0 }}>
          {STATUS_OPTS.map((s) => (
            <button
              key={s}
              className={`tab-btn${statusFilter === s ? ' active' : ''}`}
              onClick={() => setStatusFilter(s)}
            >
              {s === 'All' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((apt) => (
                <tr key={apt.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{apt.id}</td>
                  <td style={{ fontSize: 13 }}>{apt.patientName}</td>
                  <td style={{ fontSize: 13 }}>{apt.doctorName}</td>
                  <td style={{ fontSize: 13 }}>{apt.date}</td>
                  <td style={{ fontSize: 13 }}>{apt.time}</td>
                  <td style={{ fontSize: 12 }}>{apt.type}</td>
                  <td><Badge status={apt.status} label={apt.status.charAt(0).toUpperCase() + apt.status.slice(1)} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setViewApt(apt)}>Details</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', color: 'var(--secondary)', padding: 32 }}>
                    No appointments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Appointment detail modal */}
      {viewApt && (
        <div className="modal-overlay" onClick={() => setViewApt(null)}>
          <div className="modal-container" style={{ maxWidth: 500 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">Appointment — {viewApt.id}</div>
                <div style={{ fontSize: 12, color: 'var(--secondary)' }}>{viewApt.date} · {viewApt.time}</div>
              </div>
              <button className="modal-close" onClick={() => setViewApt(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              {[
                ['Patient', viewApt.patientName],
                ['Patient Age', viewApt.patientAge],
                ['Gender', viewApt.patientGender],
                ['Doctor', viewApt.doctorName],
                ['Type', viewApt.type],
                ['Room', viewApt.room],
                ['Symptoms', viewApt.symptoms],
              ].map(([label, val]) => (
                <div key={label} className="info-row">
                  <span className="info-row-label">{label}</span>
                  <span className="info-row-value">{val || '—'}</span>
                </div>
              ))}
              <div className="info-row">
                <span className="info-row-label">Change Status</span>
                <select
                  className="input-field"
                  style={{ padding: '4px 10px', fontSize: 13 }}
                  value={viewApt.status}
                  onChange={(e) => changeStatus(viewApt.id, e.target.value)}
                >
                  {['confirmed', 'pending', 'completed', 'cancelled'].map((s) => (
                    <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <Button variant="secondary" onClick={() => setViewApt(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

