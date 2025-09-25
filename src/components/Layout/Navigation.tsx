import { type NavigationItem } from "../../types/layout";
import { Link } from "react-router-dom";

interface NavigationProps {
  navigationItems: NavigationItem[];
  currentPath: string;
}

export const Navigation: React.FC<NavigationProps> = ({
  navigationItems,
  currentPath,
}) => (
  <nav className="flex gap-4">
    {navigationItems.map((item) => (
      <NavLink
        key={item.path}
        item={item}
        isActive={currentPath === item.path}
      />
    ))}
  </nav>
);

interface NavLinkProps {
  item: NavigationItem;
  isActive: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ item, isActive }) => (
  <Link
    to={item.path}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
      isActive
        ? "bg-gray-900 text-white"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    }`}
  >
    {item.icon}
    <span className="hidden sm:inline">{item.label}</span>
  </Link>
);
