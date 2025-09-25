import React from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { Home, User, LogOut } from "lucide-react";
import { useAuthStore } from "../../stores/authStore";
import { useLogoutMutation } from "../../hooks/useAuth";

const Layout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const logoutMutation = useLogoutMutation();
  const { user } = useAuthStore();

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    navigate("/auth");
  };

  if (!user) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-gray-900">
            <div className="w-8 h-8 bg-gray-900 text-white rounded-lg flex items-center justify-center font-bold">
              S
            </div>
            <span className="text-lg">Social</span>
          </div>

          <nav className="flex gap-4">
            <Link
              to="/home"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                location.pathname === "/home"
                  ? "bg-gray-900 text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Home size={20} />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Link
              to="/profile"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                location.pathname === "/profile"
                  ? "bg-gray-900 text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <User size={20} />
              <span className="hidden sm:inline">Profile</span>
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full overflow-hidden">
                <div className="w-full h-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
              <span className="font-medium text-gray-900 hidden sm:inline">
                {user.name}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto py-8 px-4">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
