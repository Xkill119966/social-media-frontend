import { type AuthMode } from "../../types/auth";

interface TabButtonProps {
  tab: { id: AuthMode; label: string };
  isActive: boolean;
  onClick: () => void;
}

export const TabButton: React.FC<TabButtonProps> = ({
  tab,
  isActive,
  onClick,
}) => (
  <button
    onClick={onClick}
    className={`flex-1 py-3 px-4 text-center font-medium transition-all ${
      isActive
        ? "bg-white/90 text-gray-800 shadow-sm"
        : "text-gray-700 hover:bg-white/30"
    }`}
    aria-pressed={isActive}
    aria-label={`Switch to ${tab.label} mode`}
  >
    {tab.label}
  </button>
);
