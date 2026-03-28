import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';

// ── Lazy-loaded pages ──────────────────────────────────────────
const LandingPage    = lazy(() => import('./pages/LandingPage'));
const AdminAuth      = lazy(() => import('./pages/admin/AdminAuth'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

const ExploreJobs    = lazy(() => import('./pages/user/ExploreJobs'));
const JobDetails     = lazy(() => import('./pages/user/JobDetails'));
const ApplyPage      = lazy(() => import('./pages/user/ApplyPage'));

// ── Full-screen loader shown while routes lazy-load ───────────
function PageLoader() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#0f172a', flexDirection: 'column', gap: '1rem',
    }}>
      <div style={{
        width: '44px', height: '44px', borderRadius: '50%',
        border: '3px solid #1e293b', borderTop: '3px solid #3b82f6',
        animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <span style={{ color: '#475569', fontSize: '0.875rem', fontWeight: '600' }}>Loading…</span>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/"                   element={<LandingPage />} />
              <Route path="/admin"              element={<AdminAuth />} />
              <Route path="/admin/dashboard"    element={<AdminDashboard />} />
              <Route path="/jobs"               element={<Navigate to="/" />} />
              <Route path="/jobs/explore"       element={<ExploreJobs />} />
              <Route path="/jobs/:id"           element={<JobDetails />} />
              <Route path="/jobs/:id/apply"     element={<ApplyPage />} />
              <Route path="*"                   element={<Navigate to="/" />} />
            </Routes>
          </Suspense>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
