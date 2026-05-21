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

const superAdminNavItems = [
  { href: '/super-admin-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/super-admin-dashboard/users', icon: Users, label: 'Users & Roles' },
  { href: '/super-admin-dashboard/announcements', icon: Megaphone, label: 'News' },
  { href: '/super-admin-dashboard/support', icon: LifeBuoy, label: 'Support' },
  { href: '/super-admin-dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/super-admin-dashboard/settings', icon: Settings, label: 'Settings' },
];

export function SuperAdminNav() {
  const pathname = usePathname();
  
  return (
    <nav className="flex items-center space-x-2 lg:space-x-4 text-sm font-medium">
      {superAdminNavItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'transition-colors hover:text-primary px-2 py-1 rounded-md flex items-center gap-2',
            pathname === item.href || (item.href !== '/super-admin-dashboard' && pathname.startsWith(item.href))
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

export function SuperAdminMobileNav() {
    const pathname = usePathname();
    return (
        <nav className="grid gap-2 text-lg font-medium">
            <Link
                href="/super-admin-dashboard"
                className="flex items-center gap-2 text-lg font-semibold mb-4"
            >
                <Package2 className="h-6 w-6 text-primary" />
                <span className="">Campus Connect (Root)</span>
            </Link>
            {superAdminNavItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        'flex items-center gap-4 rounded-xl px-3 py-2 transition-all hover:text-primary',
                        pathname === item.href || (item.href !== '/super-admin-dashboard' && pathname.startsWith(item.href))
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
