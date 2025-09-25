import { type AuthMode } from "../../types/auth";

import { TabButton } from "./TabButton";

interface TabSwitcherProps {
  tabs: { id: AuthMode; label: string }[];
  onTabChange: (mode: AuthMode) => void;
  isActiveMode: (mode: AuthMode) => boolean;
}
export const TabSwitcher: React.FC<TabSwitcherProps> = ({
  tabs,
  onTabChange,
  isActiveMode,
}) => (
  <div className="glass-effect rounded-t-xl overflow-hidden">
    <div className="flex bg-white/20">
      {tabs.map((tab) => (
        <TabButton
          key={tab.id}
          tab={tab}
          isActive={isActiveMode(tab.id)}
          onClick={() => onTabChange(tab.id)}
        />
      ))}
    </div>
  </div>
);
