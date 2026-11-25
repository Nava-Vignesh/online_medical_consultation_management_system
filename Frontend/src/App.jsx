import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PatientLayout from './layouts/PatientLayout';
import DoctorLayout from './layouts/DoctorLayout';
import AdminLayout from './layouts/AdminLayout';

// Pages - Auth
import SignInPage from './pages/SignInPage';

// Pages - Patient
import PatientDashboard from './pages/patient/PatientDashboard';
import PatientAppointments from './pages/patient/PatientAppointments';
import PatientRecords from './pages/patient/PatientRecords';
import PatientConsultations from './pages/patient/PatientConsultations';
import PatientProfile from './pages/patient/PatientProfile';

// Pages - Doctor
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorCalendar from './pages/doctor/DoctorCalendar';
import DoctorAppointments from './pages/doctor/DoctorAppointments';
import DoctorPatients from './pages/doctor/DoctorPatients';
import DoctorConsultations from './pages/doctor/DoctorConsultations';
import DoctorSchedule from './pages/doctor/DoctorSchedule';
import DoctorPrescriptions from './pages/doctor/DoctorPrescriptions';
import DoctorCertificates from './pages/doctor/DoctorCertificates';
import DoctorInvoices from './pages/doctor/DoctorInvoices';
import DoctorRecords from './pages/doctor/DoctorRecords';
import DoctorProfile from './pages/doctor/DoctorProfile';

// Pages - Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminDoctors from './pages/admin/AdminDoctors';
import AdminPatients from './pages/admin/AdminPatients';
import AdminAppointments from './pages/admin/AdminAppointments';
import AdminSettings from './pages/admin/AdminSettings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Sign In — entry point */}
        <Route path="/" element={<SignInPage />} />
        <Route path="/signin" element={<SignInPage />} />

        {/* Patient routes */}
        <Route path="/patient" element={<PatientLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<PatientDashboard />} />
          <Route path="appointments" element={<PatientAppointments />} />
          <Route path="records" element={<PatientRecords />} />
          <Route path="consultations" element={<PatientConsultations />} />
          <Route path="profile" element={<PatientProfile />} />
        </Route>

        {/* Doctor routes */}
        <Route path="/doctor" element={<DoctorLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DoctorDashboard />} />
          <Route path="calendar" element={<DoctorCalendar />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="patients" element={<DoctorPatients />} />
          <Route path="schedule" element={<DoctorSchedule />} />
          <Route path="prescriptions" element={<DoctorPrescriptions />} />
          <Route path="certificates" element={<DoctorCertificates />} />
          <Route path="invoices" element={<DoctorInvoices />} />
          <Route path="consultations" element={<DoctorConsultations />} />
          <Route path="records" element={<DoctorRecords />} />
          <Route path="profile" element={<DoctorProfile />} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="patients" element={<AdminPatients />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
