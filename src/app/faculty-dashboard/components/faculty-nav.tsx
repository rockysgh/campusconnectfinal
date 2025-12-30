'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Users,
  LayoutDashboard,
  Package2,
  Megaphone,
  CalendarDays,
  LifeBuoy
} from 'lucide-react';
import { cn } from '@/lib/utils';

const facultyNavItems = [
  { href: '/faculty-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/faculty/courses', icon: BookOpen, label: 'My Courses' },
  { href: '/faculty/students', icon: Users, label: 'My Students' },
  { href: '/faculty/announcements', icon: Megaphone, label: 'Announcements' },
  { href: '/faculty/events', icon: CalendarDays, label: 'Events' },
  { href: '/faculty/support', icon: LifeBuoy, label: 'Student Queries' },
  { href: '/faculty/resources', icon: BookOpen, label: 'Resources' },
];

export function FacultyNav() {
  const pathname = usePathname();
  
  return (
    <nav className="flex items-center space-x-2 lg:space-x-4 text-sm font-medium">
      {facultyNavItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'transition-colors hover:text-primary px-2 py-1 rounded-md',
            pathname === item.href || (item.href !== '/faculty-dashboard' && pathname.startsWith(item.href))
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

export function FacultyMobileNav() {
    const pathname = usePathname();
    return (
        <nav className="grid gap-2 text-lg font-medium">
            <Link
                href="/faculty-dashboard"
                className="flex items-center gap-2 text-lg font-semibold mb-4"
            >
                <Package2 className="h-6 w-6 text-primary" />
                <span className="">Campus Connect</span>
            </Link>
            {facultyNavItems.map((item) => (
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
