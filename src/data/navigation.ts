export interface NavigationItem {
  label: string;
  href: `#${string}`;
}

export const navigationItems: readonly NavigationItem[] = [
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Education", href: "#education" },
  { label: "Experiments", href: "#experiments" },
  { label: "Connect", href: "#connect" },
];