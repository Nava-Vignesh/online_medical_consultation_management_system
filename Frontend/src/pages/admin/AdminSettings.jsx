import { useState } from 'react';
import { Save, CheckCircle, Settings } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Button from '../../components/common/Button';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    clinicName: 'MedConsult Clinic',
    address: '24, Healthcare Avenue, Bangalore, KA 560034',
    phone: '+91 80 4567 8900',
    email: 'info@medconsult.in',
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    openTime: '09:00',
    closeTime: '18:00',
    slotDuration: 30,
    maxAppointmentsPerDay: 24,
    appointmentTypes: ['In-Person Consultation', 'Follow-up Visit', 'In-Clinic Checkup'],
  });
  const [saved, setSaved] = useState(false);

  const toggleDay = (day) => {
    setSettings((s) => ({
      ...s,
      workingDays: s.workingDays.includes(day)
        ? s.workingDays.filter((d) => d !== day)
        : [...s.workingDays, day],
    }));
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
        title="System Settings"
        subtitle="Configure clinic information and scheduling parameters"
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {saved && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--primary)', fontWeight: 500 }}>
                <CheckCircle size={16} /> Saved
              </span>
            )}
            <Button variant="primary" onClick={handleSave} icon={<Save size={15} />}>Save Settings</Button>
          </div>
        }
      />

      <form onSubmit={handleSave}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Clinic info */}
          <div className="card" style={{ padding: 24 }}>
            <div className="card-title" style={{ marginBottom: 20 }}>Clinic Information</div>
            {[
              { key: 'clinicName', label: 'Clinic Name', type: 'text' },
              { key: 'address', label: 'Address', type: 'text' },
              { key: 'phone', label: 'Phone', type: 'text' },
              { key: 'email', label: 'Email', type: 'email' },
            ].map(({ key, label, type }) => (
              <div key={key} className="form-group" style={{ marginBottom: 16 }}>
                <label className="form-label">{label}</label>
                <input
                  type={type}
                  className="input-field"
                  value={settings[key]}
                  onChange={(e) => { setSettings((s) => ({ ...s, [key]: e.target.value })); setSaved(false); }}
                />
              </div>
            ))}
          </div>

          {/* Schedule config */}
          <div className="card" style={{ padding: 24 }}>
            <div className="card-title" style={{ marginBottom: 20 }}>Scheduling Configuration</div>

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Working Days</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                {DAYS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 20,
                      border: '1.5px solid',
                      borderColor: settings.workingDays.includes(day) ? 'var(--primary)' : 'var(--border)',
                      background: settings.workingDays.includes(day) ? 'var(--primary)' : 'transparent',
                      color: settings.workingDays.includes(day) ? '#fff' : 'var(--secondary)',
                      fontSize: 12,
                      cursor: 'pointer',
                      fontWeight: settings.workingDays.includes(day) ? 600 : 400,
                      transition: 'all 0.15s',
                    }}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div className="form-group">
                <label className="form-label">Opening Time</label>
                <input type="time" className="input-field" value={settings.openTime}
                  onChange={(e) => { setSettings((s) => ({ ...s, openTime: e.target.value })); setSaved(false); }} />
              </div>
              <div className="form-group">
                <label className="form-label">Closing Time</label>
                <input type="time" className="input-field" value={settings.closeTime}
                  onChange={(e) => { setSettings((s) => ({ ...s, closeTime: e.target.value })); setSaved(false); }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div className="form-group">
                <label className="form-label">Slot Duration (mins)</label>
                <select className="input-field" value={settings.slotDuration}
                  onChange={(e) => { setSettings((s) => ({ ...s, slotDuration: Number(e.target.value) })); setSaved(false); }}>
                  {[15, 20, 30, 45, 60].map((n) => <option key={n} value={n}>{n} minutes</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Max Appointments / Day</label>
                <input type="number" className="input-field" min={1} max={100} value={settings.maxAppointmentsPerDay}
                  onChange={(e) => { setSettings((s) => ({ ...s, maxAppointmentsPerDay: Number(e.target.value) })); setSaved(false); }} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Appointment Types (comma-separated)</label>
              <textarea
                className="input-field"
                rows={3}
                value={settings.appointmentTypes.join(', ')}
                onChange={(e) => {
                  setSettings((s) => ({ ...s, appointmentTypes: e.target.value.split(',').map((t) => t.trim()) }));
                  setSaved(false);
                }}
                style={{ resize: 'vertical' }}
              />
            </div>
          </div>
        </div>

        {/* Summary card */}
        <div className="card" style={{ padding: 20, marginTop: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <Settings size={18} color="var(--primary)" />
            <div className="card-title" style={{ margin: 0 }}>Current Configuration Summary</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { label: 'Working Days', value: settings.workingDays.length },
              { label: 'Clinic Hours', value: `${settings.openTime} – ${settings.closeTime}` },
              { label: 'Slot Duration', value: `${settings.slotDuration} min` },
              { label: 'Max Daily Apts', value: settings.maxAppointmentsPerDay },
            ].map(({ label, value }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 700, fontSize: 18, color: 'var(--primary)' }}>{value}</div>
                <div style={{ fontSize: 12, color: 'var(--secondary)', marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}

