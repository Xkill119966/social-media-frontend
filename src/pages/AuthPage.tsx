import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import LoginForm from "../components/Auth/LoginForm";
import RegisterForm from "../components/Auth/RegisterForm";
import { TabSwitcher } from "../components/ui/TabSwitcher";
import { AuthHeader } from "../components/Auth/AuthHeader";
import { type AuthMode } from "../types/auth";
import { AUTH_MODES } from "../constant/auth";

// Tab configuration
const TABS = [
  { id: AUTH_MODES.LOGIN as AuthMode, label: "Login" },
  { id: AUTH_MODES.REGISTER as AuthMode, label: "Register" },
];

const AuthPage: React.FC = () => {
  const [activeMode, setActiveMode] = useState<AuthMode>(AUTH_MODES.LOGIN);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  // Redirect if authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate("/home");
    }
  }, [isAuthenticated, navigate]);

  // Tab handler
  const handleTabChange = useCallback((mode: AuthMode) => {
    setActiveMode(mode);
  }, []);

  // Check if current mode is active
  const isActiveMode = (mode: AuthMode) => activeMode === mode;

  return (
    <div className="min-h-screen mountain-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <AuthHeader />
        <TabSwitcher
          tabs={TABS}
          onTabChange={handleTabChange}
          isActiveMode={isActiveMode}
        />

        <div className="glass-effect rounded-b-xl rounded-t-none p-8 bg-white/25">
          {activeMode === AUTH_MODES.LOGIN ? <LoginForm /> : <RegisterForm />}
        </div>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-700 bg-white/20 rounded-lg px-4 py-2 backdrop-blur-sm">
            Demo credentials: demo@example.com / demo123!
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
