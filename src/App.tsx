import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout'
import MentorDashboardLayout from './components/MentorDashboardLayout'
import MenteeDashboardLayout from './components/MenteeDashboardLayout'
import AuthLayout from './components/AuthLayout'

import LoginPage from './pages/LoginPage'
import MentorCreatePage from './pages/MentorCreatePage'
import MentorListPage from './pages/MentorListPage'
import MenteeListPage from './pages/MenteeListPage'
import MenteeCreatePage from './pages/MenteeCreatePage'
import MenteeUploadPage from './pages/MenteeUploadPage'
import MenteeEditPage from './pages/MenteeEditPage'
import MenteeDashboardPage from './pages/mentee/MenteeDashboardPage'
import MenteeSelectionPage from './pages/mentee/MenteeSelectionPage'
import MentorProfilePage from './pages/mentor/MentorProfilePage'
import MentorsListPage from './pages/mentee/MentorsListPage'
import MentorRequestsPage from './pages/mentor/MentorRequestsPage'
import MentorMenteesPage from './pages/mentor/MentorMenteesPage'
import CredentialPrintPage from './pages/CredentialPrintPage'


export default function App() {
  return (
    <Routes>

      {/* Auth Routes (NO NAV) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Dashboard Routes (WITH SIDEBAR) */}
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/admin/mentors" element={<MentorListPage />} />
        <Route path="/admin/mentors/create" element={<MentorCreatePage />} />
        <Route path="/admin/mentees" element={<MenteeListPage />} />
        <Route path="/admin/mentees/create" element={<MenteeCreatePage />} />
        <Route path="/admin/mentees/upload" element={<MenteeUploadPage />} />
        <Route path="/admin/mentees/:id/edit" element={<MenteeEditPage />} />
        <Route path="/admin/credentials" element={<CredentialPrintPage />} />


      </Route>


      <Route element={<MentorDashboardLayout />}>
        <Route path="/mentor/profile" element={<MentorProfilePage />} />
        <Route path="/mentor/requests" element={<MentorRequestsPage />} />
        <Route path="/mentor/mentees" element={<MentorMenteesPage />} />
      </Route>

      <Route element={<MenteeDashboardLayout />}>
        <Route path="/mentee/dashboard" element={<MenteeDashboardPage />} />
        <Route path="/mentee/selections" element={<MenteeSelectionPage />} />
        <Route path="/mentee/mentors" element={<MentorsListPage />} />
      </Route>
    </Routes>
  )
}
