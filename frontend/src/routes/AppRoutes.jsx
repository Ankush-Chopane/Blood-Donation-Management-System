import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import PageSkeleton from '../components/PageSkeleton';

// Entry
const Welcome = lazy(() => import('../pages/Welcome'));
const Register = lazy(() => import('../pages/Register'));
const Login = lazy(() => import('../pages/Login'));

// Home
const Home = lazy(() => import('../pages/Home'));

// Find blood
const FindSearch = lazy(() => import('../pages/FindSearch'));
const FindResults = lazy(() => import('../pages/FindResults'));
const BankDetails = lazy(() => import('../pages/BankDetails'));

// Emergency SOS
const RaiseSOS = lazy(() => import('../pages/RaiseSOS'));
const LiveResponses = lazy(() => import('../pages/LiveResponses'));

// Donate
const BecomeDonor = lazy(() => import('../pages/BecomeDonor'));
const Camps = lazy(() => import('../pages/Camps'));
const DonationHistory = lazy(() => import('../pages/DonationHistory'));

// Profile
const Profile = lazy(() => import('../pages/Profile'));
const MyDetails = lazy(() => import('../pages/MyDetails'));
const MyRequests = lazy(() => import('../pages/MyRequests'));
const Notifications = lazy(() => import('../pages/Notifications'));

// Help & info
const HelpCentre = lazy(() => import('../pages/HelpCentre'));
const Verification = lazy(() => import('../pages/Verification'));

// Legacy auth & role-based ops dashboard (preserved untouched)
const Dashboard = lazy(() => import('../pages/Dashboard'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/ResetPassword'));
const VerifyEmail = lazy(() => import('../pages/VerifyEmail'));

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { token, user, loading } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (loading && !user) {
    return <PageSkeleton compact />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

const RouteFallback = () => (
  <div className="min-h-screen w-full bg-[#E9EFF0] flex justify-center">
    <div className="w-full max-w-[430px] min-h-screen bg-canvas p-5 flex flex-col gap-3">
      <div className="h-12 w-full rounded-[10px] skeleton-shimmer" />
      <div className="h-32 w-full rounded-[12px] skeleton-shimmer" />
      <div className="h-24 w-full rounded-[12px] skeleton-shimmer" />
    </div>
  </div>
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Entry (3) */}
        <Route path="/" element={<Welcome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Home (1) */}
        <Route path="/home" element={<Home />} />

        {/* Find blood (3) */}
        <Route path="/find" element={<FindSearch />} />
        <Route path="/find/results" element={<FindResults />} />
        <Route path="/find/banks/:id" element={<BankDetails />} />

        {/* Emergency SOS (2) */}
        <Route path="/sos" element={<RaiseSOS />} />
        <Route path="/sos/responses" element={<LiveResponses />} />

        {/* Donate (3) */}
        <Route path="/donate" element={<BecomeDonor />} />
        <Route path="/donate/camps" element={<Camps />} />
        <Route path="/donate/history" element={<DonationHistory />} />

        {/* Profile (4) */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/details" element={<MyDetails />} />
        <Route path="/profile/requests" element={<MyRequests />} />
        <Route path="/profile/notifications" element={<Notifications />} />

        {/* Help & info (2) */}
        <Route path="/help" element={<HelpCentre />} />
        <Route path="/verification" element={<Verification />} />

        {/* Existing backend auth helpers & Staff/Bank Dashboard */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
