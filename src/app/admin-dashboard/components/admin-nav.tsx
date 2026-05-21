'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Users,
  LifeBuoy,
  LayoutDashboard,
  Package2,
  BarChart3,
  Settings,
  Megaphone,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const adminNavItems = [
  { href: '/admin-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin-dashboard/users', icon: Users, label: 'Users & Roles' },
  { href: '/admin-dashboard/announcements', icon: Megaphone, label: 'News' },
  { href: '/admin-dashboard/support', icon: LifeBuoy, label: 'Support' },
  { href: '/admin-dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/admin-dashboard/settings', icon: Settings, label: 'Settings' },
];

export function AdminNav() {
  const pathname = usePathname();
  
  return (
    <nav className="flex items-center space-x-2 lg:space-x-4 text-sm font-medium">
      {adminNavItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'transition-colors hover:text-primary px-2 py-1 rounded-md',
            pathname === item.href || (item.href !== '/admin-dashboard' && pathname.startsWith(item.href))
              ? 'text-primary bg-muted'
              : 'text-muted-foreground'
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function AdminMobileNav() {
    const pathname = usePathname();
    return (
        <nav className="grid gap-2 text-lg font-medium">
            <Link
                href="/admin-dashboard"
                className="flex items-center gap-2 text-lg font-semibold mb-4"
            >
                <Package2 className="h-6 w-6 text-primary" />
                <span className="">Campus Connect</span>
            </Link>
            {adminNavItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        'flex items-center gap-4 rounded-xl px-3 py-2 transition-all hover:text-primary',
                        pathname === item.href || (item.href !== '/admin-dashboard' && pathname.startsWith(item.href))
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
