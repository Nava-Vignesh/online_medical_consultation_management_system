import { useState } from 'react';
import { FileText, Download, Eye, X, Pill, Award } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { dummyPrescriptions, dummyCertificates, consultationRecords } from '../../data/dummyData';

const myPrescriptions = dummyPrescriptions.filter((p) => p.patientId === 'P001');
const myCerts = dummyCertificates.filter((c) => c.patientId === 'P001');

const TABS = ['Prescriptions', 'Medical Certificates', 'Lab Reports'];

export default function PatientRecords() {
  const [activeTab, setActiveTab] = useState('Prescriptions');
  const [selectedRx, setSelectedRx] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div>
      <PageHeader
        title="Medical Records"
        subtitle="Your prescriptions, certificates and lab reports"
      />

      <div className="tab-bar" style={{ marginBottom: 20 }}>
        {TABS.map((t) => (
          <button key={t} className={`tab-btn${activeTab === t ? ' active' : ''}`} onClick={() => setActiveTab(t)}>
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'Prescriptions' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {myPrescriptions.length === 0 && (
            <div className="card" style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--secondary)' }}>
              No prescriptions on record.
            </div>
          )}
          {myPrescriptions.map((rx) => (
            <div key={rx.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px' }}>
              <div style={{ minWidth: 44, height: 44, borderRadius: 10, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Pill size={20} color="var(--primary)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>Rx — {rx.id}</div>
                <div style={{ fontSize: 12.5, color: 'var(--secondary)', marginTop: 2 }}>
                  {rx.date} &nbsp;·&nbsp; Dr. {rx.doctorName || 'Priya Nair'} &nbsp;·&nbsp; {rx.medicines?.length ?? 0} medicine(s)
                </div>
                <div style={{ fontSize: 12, color: 'var(--secondary)', marginTop: 2 }}>Diagnosis: {rx.diagnosis}</div>
              </div>
              <Button variant="secondary" size="sm" icon={<Eye size={14} />} onClick={() => setSelectedRx(rx)}>View</Button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Medical Certificates' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {myCerts.length === 0 && (
            <div className="card" style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--secondary)' }}>
              No certificates issued.
            </div>
          )}
          {myCerts.map((cert) => (
            <div key={cert.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px' }}>
              <div style={{ minWidth: 44, height: 44, borderRadius: 10, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Award size={20} color="var(--primary)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{cert.type}</div>
                <div style={{ fontSize: 12.5, color: 'var(--secondary)', marginTop: 2 }}>
                  {cert.issueDate} &nbsp;·&nbsp; {cert.id}
                </div>
                <div style={{ fontSize: 12, color: 'var(--secondary)', marginTop: 2 }}>{cert.reason}</div>
              </div>
              <Badge status="confirmed" label={cert.status || 'Issued'} />
              <Button variant="secondary" size="sm" icon={<Eye size={14} />} onClick={() => setSelectedCert(cert)}>View</Button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Lab Reports' && (
        <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <FileText size={36} color="var(--primary-light)" style={{ margin: '0 auto 12px' }} />
          <div style={{ fontWeight: 500, color: 'var(--secondary)', fontSize: 14 }}>Lab reports will appear here once your doctor uploads them.</div>
        </div>
      )}

      {/* Prescription detail modal */}
      {selectedRx && (
        <div className="modal-overlay" onClick={() => setSelectedRx(null)}>
          <div className="modal-container" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">Prescription — {selectedRx.id}</div>
                <div style={{ fontSize: 12, color: 'var(--secondary)' }}>{selectedRx.date}</div>
              </div>
              <button className="modal-close" onClick={() => setSelectedRx(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="info-row"><span className="info-row-label">Diagnosis</span><span className="info-row-value">{selectedRx.diagnosis}</span></div>
              <div className="info-row"><span className="info-row-label">Clinical Notes</span><span className="info-row-value" style={{ maxWidth: 260 }}>{selectedRx.notes || '—'}</span></div>
              <div style={{ marginTop: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10, color: 'var(--text)' }}>Medicines Prescribed</div>
                {(selectedRx.medicines || []).map((m, i) => (
                  <div key={i} style={{ background: 'var(--bg)', borderRadius: 8, padding: '10px 14px', marginBottom: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{m.name} <span style={{ fontWeight: 400, color: 'var(--secondary)' }}>— {m.dosage}</span></div>
                    <div style={{ fontSize: 12, color: 'var(--secondary)', marginTop: 3 }}>{m.frequency} · {m.duration}</div>
                    {m.instructions && <div style={{ fontSize: 12, color: 'var(--secondary)', marginTop: 2 }}>{m.instructions}</div>}
                  </div>
                ))}
              </div>
              {selectedRx.followUp && (
                <div className="info-row"><span className="info-row-label">Follow-up</span><span className="info-row-value">{selectedRx.followUp}</span></div>
              )}
            </div>
            <div className="modal-footer">
              <Button variant="secondary" onClick={() => setSelectedRx(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate detail modal */}
      {selectedCert && (
        <div className="modal-overlay" onClick={() => setSelectedCert(null)}>
          <div className="modal-container" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{selectedCert.type}</div>
              <button className="modal-close" onClick={() => setSelectedCert(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              {[
                ['Certificate ID', selectedCert.id],
                ['Issue Date', selectedCert.issueDate],
                ['Patient', selectedCert.patientName],
                ['Reason', selectedCert.reason],
                ['Validity', selectedCert.validUntil || 'N/A'],
                ['Issued By', selectedCert.issuedBy || 'Dr. Priya Nair'],
              ].map(([label, val]) => (
                <div key={label} className="info-row">
                  <span className="info-row-label">{label}</span>
                  <span className="info-row-value">{val}</span>
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <Button variant="secondary" onClick={() => setSelectedCert(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

