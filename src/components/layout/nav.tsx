
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  LayoutDashboard,
  Package2,
  Users,
  LifeBuoy,
  ClipboardCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/events', icon: CalendarDays, label: 'Events' },
  { href: '/societies', icon: Users, label: 'Societies & Clubs' },
  { href: '/placements', icon: Briefcase, label: 'Placements' },
  { href: '/resources', icon: BookOpen, label: 'Resources' },
  { href: '/attendance', icon: ClipboardCheck, label: 'Attendance' },
  { href: '/support', icon: LifeBuoy, label: 'Support' },
];

export function Nav() {
  const pathname = usePathname();
  
  return (
    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary',
            pathname.startsWith(item.href) ? 'bg-muted text-primary' : 'text-muted-foreground'
          )}
        >
          <item.icon className="h-4 w-4" />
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
                href="#"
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
