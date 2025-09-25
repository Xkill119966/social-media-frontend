import { Home, User } from "lucide-react";
import { type NavigationItem } from "../types/layout";

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { path: "/home", label: "Home", icon: <Home size={20} /> },
  { path: "/profile", label: "Profile", icon: <User size={20} /> },
];

export const BREAKPOINTS = {
  mobile: "sm",
} as const;
