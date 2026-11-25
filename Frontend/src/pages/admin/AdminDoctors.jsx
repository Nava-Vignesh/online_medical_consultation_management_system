import { useState } from 'react';
import {
  UserCheck, Plus, X, Search, Edit2, Trash2,
  CheckCircle, AlertCircle, Users
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { doctors as initialDoctors } from '../../data/dummyData';

const STATUS_OPTIONS = ['available', 'busy', 'off-duty'];

const SPECIALIZATIONS = [
  'General Physician', 'Cardiologist', 'Dermatologist',
  'Orthopedic Surgeon', 'Neurologist', 'Pediatrician', 'ENT Specialist',
  'Gynecologist', 'Psychiatrist', 'Ophthalmologist',
];

const DEPARTMENTS = [
  'General Medicine', 'Cardiology', 'Dermatology', 'Orthopedics',
  'Neurology', 'Pediatrics', 'ENT', 'Gynecology', 'Psychiatry', 'Ophthalmology',
];

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [viewDoc, setViewDoc] = useState(null);
  const [addForm, setAddForm] = useState({
    name: '', specialization: 'General Physician', department: 'General Medicine',
    email: '', phone: '', status: 'available',
  });
  const [addError, setAddError] = useState('');
  const [addSuccess, setAddSuccess] = useState(false);

  const filtered = doctors.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || d.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const changeStatus = (id, newStatus) => {
    setDoctors((prev) => prev.map((d) => d.id === id ? { ...d, status: newStatus } : d));
  };

  const deactivate = (id) => {
    setDoctors((prev) => prev.map((d) => d.id === id ? { ...d, active: !d.active } : d));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setAddError('');
    if (!addForm.name.trim() || !addForm.email.trim() || !addForm.phone.trim()) {
      setAddError('Please fill in name, email and phone.');
      return;
    }
    const newDoc = {
      id: `D${String(doctors.length + 10).padStart(3, '0')}`,
      name: addForm.name.startsWith('Dr.') ? addForm.name : `Dr. ${addForm.name}`,
      specialization: addForm.specialization,
      department: addForm.department,
      email: addForm.email,
      phone: addForm.phone,
      status: addForm.status,
      patients: 0,
      active: true,
      experience: 'New',
    };
    setDoctors((prev) => [newDoc, ...prev]);
    setAddSuccess(true);
    setTimeout(() => {
      setShowAdd(false);
      setAddSuccess(false);
      setAddForm({ name: '', specialization: 'General Physician', department: 'General Medicine', email: '', phone: '', status: 'available' });
    }, 1500);
  };

  return (
    <div>
      <PageHeader
        title="Doctor Management"
        subtitle="Manage doctor profiles, departments and availability status"
        actions={
          <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowAdd(true)}>
            Add Doctor
          </Button>
        }
      />

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--secondary)' }} />
          <input
            type="text"
            className="input-field"
            style={{ paddingLeft: 36 }}
            placeholder="Search by name or specialization…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="tab-bar" style={{ margin: 0 }}>
          {['All', ...STATUS_OPTIONS].map((s) => (
            <button
              key={s}
              className={`tab-btn${filterStatus === s ? ' active' : ''}`}
              onClick={() => setFilterStatus(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total Doctors', value: doctors.length, color: 'var(--primary)' },
          { label: 'Available', value: doctors.filter((d) => d.status === 'available').length, color: '#16a34a' },
          { label: 'On Duty (Busy)', value: doctors.filter((d) => d.status === 'busy').length, color: 'var(--warning)' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={18} color={color} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 20, color }}>{value}</div>
              <div style={{ fontSize: 12, color: 'var(--secondary)' }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Doctors table */}
      <div className="card">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Department</th>
                <th>Patients</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.id} style={{ opacity: d.active === false ? 0.5 : 1 }}>
                  <td>
                    <div style={{ fontWeight: 500, fontSize: 13.5 }}>{d.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--secondary)' }}>{d.id}</div>
                  </td>
                  <td style={{ fontSize: 13 }}>{d.specialization}</td>
                  <td style={{ fontSize: 13 }}>{d.department || 'General'}</td>
                  <td style={{ fontSize: 13 }}>{d.patients ?? 0}</td>
                  <td>
                    <select
                      className="input-field"
                      style={{ padding: '4px 8px', fontSize: 12, minWidth: 120 }}
                      value={d.status}
                      onChange={(e) => changeStatus(d.id, e.target.value)}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        className="btn btn-secondary"
                        style={{ padding: '4px 10px', fontSize: 12 }}
                        onClick={() => setViewDoc(d)}
                      >View</button>
                      <button
                        className="btn"
                        style={{
                          padding: '4px 10px', fontSize: 12,
                          background: d.active === false ? 'var(--primary-light)' : '#fef2f2',
                          color: d.active === false ? 'var(--primary)' : 'var(--danger)',
                          border: 'none', borderRadius: 6, cursor: 'pointer'
                        }}
                        onClick={() => deactivate(d.id)}
                      >
                        {d.active === false ? 'Activate' : 'Deactivate'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: 'var(--secondary)', padding: 32 }}>
                    No doctors found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View doctor modal */}
      {viewDoc && (
        <div className="modal-overlay" onClick={() => setViewDoc(null)}>
          <div className="modal-container" style={{ maxWidth: 460 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">{viewDoc.name}</div>
                <div style={{ fontSize: 12, color: 'var(--secondary)' }}>{viewDoc.id}</div>
              </div>
              <button className="modal-close" onClick={() => setViewDoc(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              {[
                ['Specialization', viewDoc.specialization],
                ['Department', viewDoc.department || 'General'],
                ['Experience', viewDoc.experience || 'N/A'],
                ['Email', viewDoc.email || 'N/A'],
                ['Phone', viewDoc.phone || 'N/A'],
                ['Patients', viewDoc.patients ?? 0],
                ['Status', viewDoc.status],
              ].map(([label, val]) => (
                <div key={label} className="info-row">
                  <span className="info-row-label">{label}</span>
                  <span className="info-row-value">{String(val)}</span>
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <Button variant="secondary" onClick={() => setViewDoc(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {/* Add doctor modal */}
      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal-container" style={{ maxWidth: 500 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add New Doctor</div>
              <button className="modal-close" onClick={() => setShowAdd(false)}><X size={18} /></button>
            </div>
            {addSuccess ? (
              <div className="modal-body" style={{ textAlign: 'center', padding: '40px 24px' }}>
                <CheckCircle size={40} color="var(--primary)" style={{ margin: '0 auto 12px' }} />
                <div style={{ fontWeight: 600 }}>Doctor added successfully!</div>
              </div>
            ) : (
              <form onSubmit={handleAdd}>
                <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="input-field" placeholder="Dr. Full Name" value={addForm.name}
                      onChange={(e) => setAddForm((f) => ({ ...f, name: e.target.value }))} required />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div className="form-group">
                      <label className="form-label">Specialization</label>
                      <select className="input-field" value={addForm.specialization}
                        onChange={(e) => setAddForm((f) => ({ ...f, specialization: e.target.value }))}>
                        {SPECIALIZATIONS.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Department</label>
                      <select className="input-field" value={addForm.department}
                        onChange={(e) => setAddForm((f) => ({ ...f, department: e.target.value }))}>
                        {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" className="input-field" placeholder="doctor@hospital.com" value={addForm.email}
                      onChange={(e) => setAddForm((f) => ({ ...f, email: e.target.value }))} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input type="text" className="input-field" placeholder="+91 9XXXXXXXXX" value={addForm.phone}
                      onChange={(e) => setAddForm((f) => ({ ...f, phone: e.target.value }))} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Initial Status</label>
                    <select className="input-field" value={addForm.status}
                      onChange={(e) => setAddForm((f) => ({ ...f, status: e.target.value }))}>
                      {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                    </select>
                  </div>
                  {addError && (
                    <div className="signin-error"><AlertCircle size={14} /><span>{addError}</span></div>
                  )}
                </div>
                <div className="modal-footer">
                  <Button variant="primary" type="submit">Add Doctor</Button>
                  <Button variant="secondary" type="button" onClick={() => setShowAdd(false)}>Cancel</Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

