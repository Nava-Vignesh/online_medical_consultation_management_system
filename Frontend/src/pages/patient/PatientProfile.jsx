import { useState } from 'react';
import { User, Save, CheckCircle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';
import { dummyPatient } from '../../data/dummyData';

export default function PatientProfile() {
  const [form, setForm] = useState({
    name: dummyPatient.name,
    age: dummyPatient.age,
    gender: dummyPatient.gender,
    bloodGroup: dummyPatient.bloodGroup,
    email: dummyPatient.email,
    phone: dummyPatient.phone,
    address: dummyPatient.address,
    allergies: dummyPatient.allergies,
    chronicConditions: dummyPatient.chronicConditions,
    emergencyContact: dummyPatient.emergencyContact,
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <PageHeader
        title="My Profile"
        subtitle="View and update your personal and medical information"
      />

      <form onSubmit={handleSave}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Personal info */}
          <div className="card" style={{ padding: 24 }}>
            <div className="card-title" style={{ marginBottom: 20 }}>Personal Information</div>
            {[
              { key: 'name', label: 'Full Name', type: 'text' },
              { key: 'age', label: 'Age', type: 'number' },
              { key: 'email', label: 'Email', type: 'email' },
              { key: 'phone', label: 'Phone', type: 'text' },
              { key: 'address', label: 'Address', type: 'text' },
            ].map(({ key, label, type }) => (
              <div key={key} className="form-group" style={{ marginBottom: 16 }}>
                <label className="form-label">{label}</label>
                <input
                  type={type}
                  className="input-field"
                  value={form[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                />
              </div>
            ))}

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Gender</label>
              <select className="input-field" value={form.gender} onChange={(e) => handleChange('gender', e.target.value)}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Blood Group</label>
              <select className="input-field" value={form.bloodGroup} onChange={(e) => handleChange('bloodGroup', e.target.value)}>
                {['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'].map((bg) => (
                  <option key={bg}>{bg}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Medical info */}
          <div className="card" style={{ padding: 24 }}>
            <div className="card-title" style={{ marginBottom: 20 }}>Medical Information</div>

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Known Allergies</label>
              <textarea
                className="input-field"
                rows={3}
                value={form.allergies}
                onChange={(e) => handleChange('allergies', e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Chronic Conditions</label>
              <textarea
                className="input-field"
                rows={3}
                value={form.chronicConditions}
                onChange={(e) => handleChange('chronicConditions', e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Emergency Contact</label>
              <input
                type="text"
                className="input-field"
                value={form.emergencyContact}
                onChange={(e) => handleChange('emergencyContact', e.target.value)}
              />
            </div>

            {/* Patient ID card */}
            <div style={{ marginTop: 24, background: 'var(--primary)', borderRadius: 10, padding: '16px 20px', color: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <User size={20} />
                <span style={{ fontWeight: 700, fontSize: 15 }}>Patient ID Card</span>
              </div>
              <div style={{ fontSize: 13 }}><strong>ID:</strong> {dummyPatient.id}</div>
              <div style={{ fontSize: 13 }}><strong>Name:</strong> {form.name}</div>
              <div style={{ fontSize: 13 }}><strong>Blood Group:</strong> {form.bloodGroup}</div>
              <div style={{ fontSize: 12, opacity: 0.75, marginTop: 8 }}>MedConsult — 2026</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Button variant="primary" type="submit" icon={<Save size={15} />}>Save Changes</Button>
          {saved && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--primary)', fontWeight: 500 }}>
              <CheckCircle size={16} /> Profile updated successfully
            </span>
          )}
        </div>
      </form>
    </div>
  );
}

