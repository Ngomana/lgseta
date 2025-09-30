interface NavItemProps {
  href: string;
  label: string;
  LinkComponent: React.ComponentType<{
    href: string;
    children: React.ReactNode;
  }>;
}

export function NavItem({ href, label, LinkComponent }: NavItemProps) {
  return <LinkComponent href={href}>{label}</LinkComponent>;
}
