import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { supabase } from "../supabaseClient";
import AuthLayout from "../components/layout/AuthLayout";
import LoginPage from "../pages/public/login";
import SignupPage from "../pages/public/signup";
import ForgotPasswordPage from "../pages/public/forgotPassword";
import LoggedLayout from "../components/layout/LoggedLayout";
import DashboardPage from "../pages/private/dashboard";
import AssetsPage from "../pages/private/assets";
import ScanningPage from "../pages/private/scanning";
import AccountSettingsPage from "../pages/private/accountSettings";
import PlansAndPricingPage from "../pages/private/plansAndPricing";
import PageNotFound from "../pages/public/PageNotFound";
import RecycleBinPage from "../pages/private/recycleBin";
import { login } from "../store/login/actions";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useSelector((state) => state.login);
  return isLoggedIn ? children : <Navigate to="/" />;
};

const PublicRoute = ({ children }) => {
  const { isLoggedIn } = useSelector((state) => state.login);
  return !isLoggedIn ? children : <Navigate to="/dashboard" />;
};

const AppRoutes = () => {
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.login);

  useEffect(() => {
    const fetchSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        dispatch(login());
      }
    };

    fetchSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session) {
          dispatch(login());
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [dispatch]);

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/"
        element={
          <PublicRoute>
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          </PublicRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <AuthLayout>
              <SignupPage />
            </AuthLayout>
          </PublicRoute>
        }
      />
      <Route
        path="/forgotPassword"
        element={
          <PublicRoute>
            <AuthLayout>
              <ForgotPasswordPage />
            </AuthLayout>
          </PublicRoute>
        }
      />

      {/* Private routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <LoggedLayout>
              <DashboardPage />
            </LoggedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/assets"
        element={
          <ProtectedRoute>
            <LoggedLayout>
              <AssetsPage />
            </LoggedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/scanning"
        element={
          <ProtectedRoute>
            <LoggedLayout>
              <ScanningPage />
            </LoggedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/accountSettings"
        element={
          <ProtectedRoute>
            <LoggedLayout>
              <AccountSettingsPage />
            </LoggedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/plansAndPricing"
        element={
          <ProtectedRoute>
            <LoggedLayout>
              <PlansAndPricingPage />
            </LoggedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/recycleBin"
        element={
          <ProtectedRoute>
            <LoggedLayout>
              <RecycleBinPage />
            </LoggedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="*"
        element={
          isLoggedIn ? (
            <LoggedLayout isPageNotFound={true}>
              <PageNotFound />
            </LoggedLayout>
          ) : (
            <PageNotFound />
          )
        }
      />
    </Routes>
  );
};

export default AppRoutes;
