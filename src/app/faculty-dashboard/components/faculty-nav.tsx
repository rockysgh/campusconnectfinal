
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Megaphone,
  BookOpen,
  LifeBuoy,
  UserCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/faculty-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/faculty/announcements', icon: Megaphone, label: 'News' },
  { href: '/faculty/resources', icon: BookOpen, label: 'Resources' },
  { href: '/faculty/support', icon: LifeBuoy, label: 'Queries' },
  { href: '/profile', icon: UserCircle, label: 'Profile' },
];

export function FacultyNav() {
  const pathname = usePathname();
  
  return (
    <nav className="flex items-center space-x-2 lg:space-x-4 text-sm font-medium">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'transition-colors hover:text-primary px-2 py-1 rounded-md flex items-center gap-2',
            pathname === item.href || (item.href !== '/faculty-dashboard' && pathname.startsWith(item.href))
              ? 'text-primary bg-muted'
              : 'text-muted-foreground'
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function FacultyMobileNav() {
    const pathname = usePathname();
    return (
        <nav className="grid gap-2 text-lg font-medium">
            <div className="flex items-center gap-2 text-lg font-semibold mb-4 px-3">
                <span className="text-primary">Faculty Hub</span>
            </div>
            {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        'flex items-center gap-4 rounded-xl px-3 py-2 transition-all hover:text-primary',
                        pathname === item.href || (item.href !== '/faculty-dashboard' && pathname.startsWith(item.href))
                          ? 'bg-muted text-primary' 
                          : 'text-muted-foreground'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                </Link>
            ))}
      </nav>
    )
}
