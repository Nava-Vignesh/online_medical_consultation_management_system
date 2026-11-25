import { useState } from 'react';
import { Search, X, Eye, ToggleLeft, ToggleRight } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { patients as initialPatients } from '../../data/dummyData';

export default function AdminPatients() {
  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState('');
  const [viewPatient, setViewPatient] = useState(null);

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.bloodGroup && p.bloodGroup.toLowerCase().includes(search.toLowerCase())) ||
    (p.conditions && p.conditions.toLowerCase().includes(search.toLowerCase()))
  );

  const toggleActive = (id) => {
    setPatients((prev) => prev.map((p) => p.id === id ? { ...p, active: p.active === false ? true : false } : p));
  };

  return (
    <div>
      <PageHeader
        title="Patient Management"
        subtitle="View and manage all registered patients"
      />

      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--secondary)' }} />
          <input
            type="text"
            className="input-field"
            style={{ paddingLeft: 36 }}
            placeholder="Search by name, blood group or condition…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 13, color: 'var(--secondary)', gap: 6 }}>
          <span style={{ fontWeight: 600, color: 'var(--text)' }}>{filtered.length}</span> patients
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Age / Gender</th>
                <th>Blood Group</th>
                <th>Conditions</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} style={{ opacity: p.active === false ? 0.5 : 1 }}>
                  <td>
                    <div style={{ fontWeight: 500, fontSize: 13.5 }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--secondary)' }}>{p.id}</div>
                  </td>
                  <td style={{ fontSize: 13 }}>{p.age} / {p.gender}</td>
                  <td><span style={{ fontWeight: 600, color: 'var(--primary)', fontSize: 13 }}>{p.bloodGroup}</span></td>
                  <td style={{ fontSize: 12.5, maxWidth: 180 }}>{p.conditions || '—'}</td>
                  <td style={{ fontSize: 12.5 }}>{p.phone || '—'}</td>
                  <td>
                    <Badge
                      status={p.active === false ? 'cancelled' : 'confirmed'}
                      label={p.active === false ? 'Inactive' : 'Active'}
                    />
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setViewPatient(p)}>
                        View
                      </button>
                      <button
                        className="btn"
                        style={{
                          padding: '4px 10px', fontSize: 12,
                          background: p.active === false ? 'var(--primary-light)' : '#fef2f2',
                          color: p.active === false ? 'var(--primary)' : 'var(--danger)',
                          border: 'none', borderRadius: 6, cursor: 'pointer'
                        }}
                        onClick={() => toggleActive(p.id)}
                      >
                        {p.active === false ? 'Activate' : 'Deactivate'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', color: 'var(--secondary)', padding: 32 }}>
                    No patients found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient profile modal */}
      {viewPatient && (
        <div className="modal-overlay" onClick={() => setViewPatient(null)}>
          <div className="modal-container" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">{viewPatient.name}</div>
                <div style={{ fontSize: 12, color: 'var(--secondary)' }}>{viewPatient.id}</div>
              </div>
              <button className="modal-close" onClick={() => setViewPatient(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              {[
                ['Age', viewPatient.age],
                ['Gender', viewPatient.gender],
                ['Blood Group', viewPatient.bloodGroup],
                ['Phone', viewPatient.phone || '—'],
                ['Email', viewPatient.email || '—'],
                ['Address', viewPatient.address || '—'],
                ['Allergies', viewPatient.allergies || '—'],
                ['Conditions', viewPatient.conditions || '—'],
                ['Emergency Contact', viewPatient.emergencyContact || '—'],
              ].map(([label, val]) => (
                <div key={label} className="info-row">
                  <span className="info-row-label">{label}</span>
                  <span className="info-row-value">{String(val)}</span>
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <Button variant="secondary" onClick={() => setViewPatient(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

