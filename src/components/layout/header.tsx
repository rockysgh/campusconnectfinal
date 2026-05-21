
'use client';
import { Bell, Menu, Package2, CalendarCheck, CircleUser } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ThemeToggle } from '../theme-toggle';
import { Nav as StudentNav, MobileNav as StudentMobileNav } from '@/app/dashboard/components/nav';
import { AdminNav, AdminMobileNav } from '@/app/admin-dashboard/components/admin-nav';
import { FacultyNav, FacultyMobileNav } from '@/app/faculty-dashboard/components/faculty-nav';
import { PlacementNav, PlacementMobileNav } from '@/app/placement-officer-dashboard/components/placement-nav';
import { SocietyNav, SocietyMobileNav } from '@/app/society-head-dashboard/components/society-nav';
import { OrganizerNav, OrganizerMobileNav } from '@/app/events-organizer-dashboard/components/organizer-nav';
import { LibraryNav, LibraryMobileNav } from '@/app/library-head-dashboard/components/library-nav';
import { useAuth } from '@/firebase';

export function AppHeader() {
  const router = useRouter();
  const auth = useAuth();
  const [userName, setUserName] = useState('User');
  const [userAvatar, setUserAvatar] = useState('https://picsum.photos/seed/user1/100/100');
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const loadUserData = () => {
      const storedName = localStorage.getItem('userName');
      if (storedName) setUserName(storedName);
      const storedAvatar = localStorage.getItem('userAvatar');
      if (storedAvatar) setUserAvatar(storedAvatar);
      const storedRole = localStorage.getItem('userRole');
      if (storedRole) setUserRole(storedRole);
    };

    loadUserData();
    window.addEventListener('storage', loadUserData);
    return () => window.removeEventListener('storage', loadUserData);
  }, []);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      localStorage.clear();
      sessionStorage.clear();
      window.dispatchEvent(new Event('storage'));
      router.push('/');
    } catch (error) {
      console.error("Sign out failed", error);
    }
  };

  const getDashboardLink = () => {
    switch(userRole) {
        case 'Admin': return '/admin-dashboard';
        case 'SuperAdmin': return '/super-admin-dashboard';
        case 'Faculty': return '/faculty-dashboard';
        case 'Placement Officer': return '/placement-officer-dashboard';
        case 'Society Head': return '/society-head-dashboard';
        case 'Events Organizer': return '/events-organizer-dashboard';
        case 'Library Head': return '/library-head-dashboard';
        case 'Student': return '/dashboard';
        default: return '/dashboard';
    }
  }

  const getNav = () => {
    switch (userRole) {
      case 'Admin':
      case 'SuperAdmin': return { Nav: AdminNav, MobileNav: AdminMobileNav };
      case 'Faculty': return { Nav: FacultyNav, MobileNav: FacultyMobileNav };
      case 'Placement Officer': return { Nav: PlacementNav, MobileNav: PlacementMobileNav };
      case 'Society Head': return { Nav: SocietyNav, MobileNav: SocietyMobileNav };
      case 'Events Organizer': return { Nav: OrganizerNav, MobileNav: OrganizerMobileNav };
      case 'Library Head': return { Nav: LibraryNav, MobileNav: LibraryMobileNav };
      default: return { Nav: StudentNav, MobileNav: StudentMobileNav };
    }
  }

  const { Nav: CurrentNav, MobileNav: CurrentMobileNav } = getNav();

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-4 lg:px-6 sticky top-0 z-30">
        <Sheet>
            <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
            </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
                <CurrentMobileNav />
            </SheetContent>
        </Sheet>
        <Link href={getDashboardLink()} className="flex items-center gap-2 font-headline font-semibold text-primary">
            <Package2 className="h-6 w-6" />
            <span className="hidden sm:inline-block">Campus Connect</span>
        </Link>
        
        <div className="hidden md:flex flex-1 justify-center">
            <CurrentNav />
        </div>

      <div className="flex items-center gap-2 md:gap-4">
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-destructive rounded-full" />
              <span className="sr-only">Toggle notifications</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[320px]">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex items-start gap-3">
                <CalendarCheck className="h-5 w-5 mt-1 text-blue-500" />
                <div>
                    <p className="font-medium">System Alert</p>
                    <p className="text-xs text-muted-foreground">Welcome to the new dashboard interface.</p>
                </div>
            </DropdownMenuItem>
             <DropdownMenuItem className="flex items-center justify-center p-2">
                <p className="text-sm text-muted-foreground">View all history</p>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={userAvatar} alt={`@${userName}`} />
                <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{userName}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link href="/profile">Profile</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link href="/support">Support</Link></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
