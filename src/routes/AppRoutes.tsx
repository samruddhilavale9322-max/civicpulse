import { Route, Routes } from 'react-router-dom';
import { AdminComplaintsPage } from '@/pages/AdminComplaintsPage';
import { AdminDashboardPage } from '@/pages/AdminDashboardPage';
import { AdminMapPage } from '@/pages/AdminMapPage';
import { CitizenDashboardPage } from '@/pages/CitizenDashboardPage';
import { ComplaintDetailPage } from '@/pages/ComplaintDetailPage';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/LoginPage';
import { MyComplaintsPage } from '@/pages/MyComplaintsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { ReportIssuePage } from '@/pages/ReportIssuePage';

/**
 * Top-level route definitions for CivicPulse.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<CitizenDashboardPage />} />
      <Route path="/report" element={<ReportIssuePage />} />
      <Route path="/my-complaints" element={<MyComplaintsPage />} />
      <Route path="/complaints/:id" element={<ComplaintDetailPage />} />
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/admin/complaints" element={<AdminComplaintsPage />} />
      <Route path="/admin/map" element={<AdminMapPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
