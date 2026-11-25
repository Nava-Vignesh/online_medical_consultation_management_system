import { useState } from 'react';
import { MessageSquare, ChevronDown, ChevronUp, Pill, Calendar, X, Eye } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { consultationRecords } from '../../data/dummyData';

const myConsultations = consultationRecords.filter((c) => c.patientId === 'P001');

export default function PatientConsultations() {
  const [expanded, setExpanded] = useState(null);
  const [detailModal, setDetailModal] = useState(null);

  const toggle = (id) => setExpanded((v) => (v === id ? null : id));

  return (
    <div>
      <PageHeader
        title="Consultation History"
        subtitle="Your past in-person consultations, diagnoses and clinical notes"
      />

      {myConsultations.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '64px 24px', color: 'var(--secondary)' }}>
          No consultation records found.
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {myConsultations.map((c, idx) => {
          const isOpen = expanded === c.id;
          return (
            <div key={c.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              {/* Timeline header */}
              <div
                style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', cursor: 'pointer', borderBottom: isOpen ? '1px solid var(--border)' : 'none' }}
                onClick={() => toggle(c.id)}
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: c.status === 'completed' ? 'var(--primary)' : 'var(--warning)' }} />
                  {idx < myConsultations.length - 1 && (
                    <div style={{ width: 2, height: 24, background: 'var(--border)' }} />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{c.diagnosis || 'Consultation'}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--secondary)', marginTop: 2 }}>
                    {c.date} &nbsp;·&nbsp; {c.doctorName} &nbsp;·&nbsp; {c.type || 'In-Person Consultation'}
                  </div>
                </div>
                <Badge status={c.status || 'completed'} label={c.status ? c.status.charAt(0).toUpperCase() + c.status.slice(1) : 'Completed'} />
                {isOpen ? <ChevronUp size={16} color="var(--secondary)" /> : <ChevronDown size={16} color="var(--secondary)" />}
              </div>

              {/* Expanded details */}
              {isOpen && (
                <div style={{ padding: '16px 20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--secondary)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Clinical Notes</div>
                      <p style={{ fontSize: 13.5, color: 'var(--text)', margin: 0, lineHeight: 1.6 }}>{c.notes || '—'}</p>
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--secondary)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Vitals</div>
                      {c.vitals ? (
                        Object.entries(c.vitals).map(([k, v]) => (
                          <div key={k} className="info-row" style={{ padding: '4px 0' }}>
                            <span className="info-row-label" style={{ textTransform: 'capitalize' }}>{k}</span>
                            <span className="info-row-value">{v}</span>
                          </div>
                        ))
                      ) : <p style={{ fontSize: 13, color: 'var(--secondary)', margin: 0 }}>Not recorded</p>}
                    </div>
                  </div>

                  {c.medicines && c.medicines.length > 0 && (
                    <div style={{ marginTop: 16 }}>
                      <div style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--secondary)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        <Pill size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />Medicines Prescribed
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {c.medicines.map((m, mi) => (
                          <div key={mi} style={{ background: 'var(--primary-light)', borderRadius: 8, padding: '6px 12px', fontSize: 12.5 }}>
                            <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{m.name}</span>
                            <span style={{ color: 'var(--secondary)', marginLeft: 6 }}>{m.dosage} · {m.frequency}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {c.followUp && (
                    <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--secondary)' }}>
                      <Calendar size={14} />
                      <span>Follow-up: <strong style={{ color: 'var(--text)' }}>{c.followUp}</strong></span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

