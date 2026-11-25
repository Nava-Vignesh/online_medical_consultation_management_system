import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar, Clock, User, FileText, Plus, X, ChevronRight,
  CheckCircle, AlertCircle, XCircle, RotateCcw
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { appointments, dummyPatient, doctors } from '../../data/dummyData';

const TODAY = '2026-11-25';

const myApts = appointments.filter((a) => a.patientId === 'P001');

const STATUS_TABS = ['All', 'Upcoming', 'Completed', 'Cancelled'];

const timeSlots = [
  '09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM',
  '12:00 PM','02:00 PM','02:30 PM','03:00 PM','03:30 PM','04:00 PM','04:30 PM',
];

function statusIcon(s) {
  if (s === 'confirmed') return <CheckCircle size={14} color="#245C4A" />;
  if (s === 'completed') return <CheckCircle size={14} color="#2563eb" />;
  if (s === 'cancelled') return <XCircle size={14} color="#c0392b" />;
  return <AlertCircle size={14} color="#d97706" />;
}

export default function PatientAppointments() {
  const navigate = useNavigate();
  const [apts, setApts] = useState(myApts);
  const [activeTab, setActiveTab] = useState('All');
  const [showBook, setShowBook] = useState(false);
  const [selectedApt, setSelectedApt] = useState(null);

  // Book form state
  const [form, setForm] = useState({
    doctorId: 'D001', date: '', time: '', reason: '',
  });
  const [bookError, setBookError] = useState('');
  const [bookSuccess, setBookSuccess] = useState(false);

  const filtered = apts.filter((a) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Upcoming') return ['confirmed', 'pending'].includes(a.status);
    if (activeTab === 'Completed') return a.status === 'completed';
    if (activeTab === 'Cancelled') return a.status === 'cancelled';
    return true;
  });

  const handleCancel = (id) => {
    setApts((prev) => prev.map((a) => a.id === id ? { ...a, status: 'cancelled' } : a));
    setSelectedApt(null);
  };

  const handleBook = (e) => {
    e.preventDefault();
    setBookError('');
    if (!form.date || !form.time || !form.reason.trim()) {
      setBookError('Please fill in all fields.');
      return;
    }
    const conflict = apts.find(
      (a) => a.date === form.date && a.time === form.time && a.status !== 'cancelled'
    );
    if (conflict) {
      setBookError('That time slot is already booked. Please choose another.');
      return;
    }
    const doc = doctors.find((d) => d.id === form.doctorId) || doctors[0];
    const newApt = {
      id: `APT${Date.now()}`,
      patientId: 'P001',
      patientName: dummyPatient.name,
      patientAge: dummyPatient.age,
      patientGender: dummyPatient.gender,
      doctorName: doc.name,
      doctorId: doc.id,
      date: form.date,
      time: form.time,
      type: 'In-Person Consultation',
      symptoms: form.reason,
      vitals: {},
      status: 'pending',
      room: 'Consultation Room 2A',
    };
    setApts((prev) => [newApt, ...prev]);
    setBookSuccess(true);
    setTimeout(() => { setShowBook(false); setBookSuccess(false); setForm({ doctorId: 'D001', date: '', time: '', reason: '' }); }, 1800);
  };

  return (
    <div>
      <PageHeader
        title="My Appointments"
        subtitle="View, book and manage your in-person consultations"
        actions={
          <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowBook(true)}>
            Book Appointment
          </Button>
        }
      />

      {/* Tabs */}
      <div className="tab-bar" style={{ marginBottom: 20 }}>
        {STATUS_TABS.map((t) => (
          <button
            key={t}
            className={`tab-btn${activeTab === t ? ' active' : ''}`}
            onClick={() => setActiveTab(t)}
          >
            {t}
            <span className="tab-count">
              {t === 'All' ? apts.length
                : t === 'Upcoming' ? apts.filter((a) => ['confirmed', 'pending'].includes(a.status)).length
                : t === 'Completed' ? apts.filter((a) => a.status === 'completed').length
                : apts.filter((a) => a.status === 'cancelled').length}
            </span>
          </button>
        ))}
      </div>

      {/* Appointments list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--secondary)' }}>
            No appointments in this category.
          </div>
        )}
        {filtered.map((apt) => (
          <div key={apt.id} className="card apt-list-row" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', cursor: 'pointer' }} onClick={() => setSelectedApt(apt)}>
            <div style={{ minWidth: 48, height: 48, borderRadius: 10, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={20} color="var(--primary)" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{apt.doctorName}</div>
              <div style={{ fontSize: 12.5, color: 'var(--secondary)', marginTop: 2 }}>
                {apt.date} &nbsp;·&nbsp; {apt.time} &nbsp;·&nbsp; {apt.type}
              </div>
              <div style={{ fontSize: 12, color: 'var(--secondary)', marginTop: 2 }}>{apt.room}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {statusIcon(apt.status)}
              <Badge status={apt.status} label={apt.status.charAt(0).toUpperCase() + apt.status.slice(1)} />
            </div>
            <ChevronRight size={16} color="var(--secondary)" />
          </div>
        ))}
      </div>

      {/* Appointment detail modal */}
      {selectedApt && (
        <div className="modal-overlay" onClick={() => setSelectedApt(null)}>
          <div className="modal-container" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">Appointment Details</div>
                <div style={{ fontSize: 12, color: 'var(--secondary)' }}>{selectedApt.id}</div>
              </div>
              <button className="modal-close" onClick={() => setSelectedApt(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              {[
                ['Doctor', selectedApt.doctorName],
                ['Date', selectedApt.date],
                ['Time', selectedApt.time],
                ['Type', selectedApt.type],
                ['Room', selectedApt.room],
                ['Symptoms', selectedApt.symptoms],
              ].map(([label, val]) => (
                <div key={label} className="info-row">
                  <span className="info-row-label">{label}</span>
                  <span className="info-row-value">{val}</span>
                </div>
              ))}
              <div className="info-row">
                <span className="info-row-label">Status</span>
                <span><Badge status={selectedApt.status} label={selectedApt.status.charAt(0).toUpperCase() + selectedApt.status.slice(1)} /></span>
              </div>
            </div>
            {['confirmed', 'pending'].includes(selectedApt.status) && (
              <div className="modal-footer">
                <Button variant="danger" onClick={() => handleCancel(selectedApt.id)}>Cancel Appointment</Button>
                <Button variant="secondary" onClick={() => setSelectedApt(null)}>Close</Button>
              </div>
            )}
            {!['confirmed', 'pending'].includes(selectedApt.status) && (
              <div className="modal-footer">
                <Button variant="secondary" onClick={() => setSelectedApt(null)}>Close</Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Book appointment modal */}
      {showBook && (
        <div className="modal-overlay" onClick={() => setShowBook(false)}>
          <div className="modal-container" style={{ maxWidth: 500 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Book New Appointment</div>
              <button className="modal-close" onClick={() => setShowBook(false)}><X size={18} /></button>
            </div>
            {bookSuccess ? (
              <div className="modal-body" style={{ textAlign: 'center', padding: '40px 24px' }}>
                <CheckCircle size={40} color="var(--primary)" style={{ margin: '0 auto 12px' }} />
                <div style={{ fontWeight: 600, fontSize: 15 }}>Appointment Requested!</div>
                <div style={{ fontSize: 13, color: 'var(--secondary)', marginTop: 6 }}>Your appointment is pending confirmation.</div>
              </div>
            ) : (
              <form onSubmit={handleBook}>
                <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Select Doctor</label>
                    <select
                      className="input-field"
                      value={form.doctorId}
                      onChange={(e) => setForm((f) => ({ ...f, doctorId: e.target.value }))}
                    >
                      {doctors.map((d) => (
                        <option key={d.id} value={d.id}>{d.name} — {d.specialization}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred Date</label>
                    <input
                      type="date"
                      className="input-field"
                      value={form.date}
                      min={TODAY}
                      onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred Time</label>
                    <select
                      className="input-field"
                      value={form.time}
                      onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                      required
                    >
                      <option value="">Select a slot</option>
                      {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Reason / Symptoms</label>
                    <textarea
                      className="input-field"
                      rows={3}
                      placeholder="Briefly describe your symptoms or reason for visit"
                      value={form.reason}
                      onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))}
                      required
                      style={{ resize: 'vertical' }}
                    />
                  </div>
                  {bookError && (
                    <div className="signin-error">
                      <AlertCircle size={14} /><span>{bookError}</span>
                    </div>
                  )}
                </div>
                <div className="modal-footer">
                  <Button variant="primary" type="submit">Confirm Booking</Button>
                  <Button variant="secondary" type="button" onClick={() => setShowBook(false)}>Cancel</Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

