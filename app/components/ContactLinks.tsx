import { Github, Linkedin, Mail } from 'lucide-react';
import { site } from '@/lib/site';

const links = [
  {
    label: 'Email',
    href: `mailto:${site.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'github.com',
    href: site.socials.github,
    icon: Github,
    external: true,
  },
  {
    label: 'linkedin.com',
    href: site.socials.linkedin,
    icon: Linkedin,
    external: true,
  },
];

export function ContactLinks() {
  return (
    <ul className="space-y-3">
      {links.map(({ label, href, icon: Icon, external }) => (
        <li key={href}>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex items-center gap-3 rounded-xl border border-transparent px-2 py-2 text-sm font-medium transition-colors hover:border-border/60 hover:bg-muted/40"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-foreground group-hover:text-background">
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className="truncate">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
