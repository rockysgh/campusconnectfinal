
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  Package2,
  Users,
  LifeBuoy,
  Megaphone,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/events', icon: CalendarDays, label: 'Events' },
  { href: '/societies', icon: Users, label: 'Societies & Clubs' },
  { href: '/placements', icon: Briefcase, label: 'Placements' },
  { href: '/announcements', icon: Megaphone, label: 'Announcements' },
  { href: '/resources', icon: BookOpen, label: 'Resources' },
  { href: '/support', icon: LifeBuoy, label: 'Support' },
];

export function Nav() {
  const pathname = usePathname();
  
  return (
    <nav className="flex items-center space-x-2 lg:space-x-4 text-sm font-medium">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'transition-colors hover:text-primary px-2 py-1 rounded-md',
            pathname.startsWith(item.href) ? 'text-primary bg-muted' : 'text-muted-foreground'
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function MobileNav() {
    const pathname = usePathname();
    return (
        <nav className="grid gap-2 text-lg font-medium">
            <Link
                href="/dashboard"
                className="flex items-center gap-2 text-lg font-semibold mb-4"
            >
                <Package2 className="h-6 w-6 text-primary" />
                <span className="">Campus Connect</span>
            </Link>
            {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        'flex items-center gap-4 rounded-xl px-3 py-2 transition-all hover:text-primary',
                        pathname.startsWith(item.href) ? 'bg-muted text-primary' : 'text-muted-foreground'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                </Link>
            ))}
      </nav>
    )
}

    