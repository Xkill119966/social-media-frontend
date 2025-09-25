import React from "react";
import { useLocation } from "react-router-dom";
import { type NavigationItem } from "../../types/layout";
import { LogOut } from "lucide-react";
import { Navigation } from "./Navigation";

interface HeaderProps {
  navigationItems: NavigationItem[];
  user: { name: string };
  onLogout: () => void;
}

const Logo: React.FC = () => (
  <div className="flex items-center gap-2 font-semibold text-gray-900">
    <div className="w-8 h-8 bg-gray-900 text-white rounded-lg flex items-center justify-center font-bold">
      S
    </div>
    <span className="text-lg">Social</span>
  </div>
);

interface UserMenuProps {
  user: { name: string };
  onLogout: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({ user, onLogout }) => (
  <div className="flex items-center gap-4">
    <UserAvatar user={user} />
    <LogoutButton onLogout={onLogout} />
  </div>
);

const UserAvatar: React.FC<{ user: { name: string } }> = ({ user }) => (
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
);

const LogoutButton: React.FC<{ onLogout: () => void }> = ({ onLogout }) => (
  <button
    onClick={onLogout}
    className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all"
  >
    <LogOut size={16} />
    <span className="hidden sm:inline">Logout</span>
  </button>
);

export const Header: React.FC<HeaderProps> = ({
  navigationItems,
  user,
  onLogout,
}) => {
  const location = useLocation();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Logo />
        <Navigation
          navigationItems={navigationItems}
          currentPath={location.pathname}
        />
        <UserMenu user={user} onLogout={onLogout} />
      </div>
    </header>
  );
};
