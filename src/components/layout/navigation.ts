import { Bookmark, Home, MessageCircleQuestion, Settings, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", shortLabel: "Home", icon: Home },
  { href: "/ask", label: "Ask a Question", shortLabel: "Ask", icon: MessageCircleQuestion },
  { href: "/my-dhikr", label: "My Dhikr", shortLabel: "My Dhikr", icon: Bookmark },
  { href: "/settings", label: "Settings", shortLabel: "Settings", icon: Settings },
];

export const isActivePath = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
