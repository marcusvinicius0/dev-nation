import type { LucideIcon } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon?: LucideIcon;
};

export type SuggestionItem = {
  name: string;
  title: string;
};

export type FooterColumn = {
  title: string;
  items: { label: string; href: string }[];
};

export type AuthMode = "signin" | "signup";
