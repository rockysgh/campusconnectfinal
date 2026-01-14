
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
import { Nav, MobileNav } from '@/app/dashboard/components/nav';
import { AdminNav, AdminMobileNav } from '@/app/admin-dashboard/components/admin-nav';
import { FacultyNav, FacultyMobileNav } from '@/app/faculty-dashboard/components/faculty-nav';

export function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [userName, setUserName] = useState('User');
  const [userAvatar, setUserAvatar] = useState('https://picsum.photos/seed/user1/100/100');
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userDepartment, setUserDepartment] = useState<string | null>(null);
  const [userTeacherId, setUserTeacherId] = useState<string | null>(null);

  useEffect(() => {
    const loadUserData = () => {
      const storedName = localStorage.getItem('userName');
      if (storedName) {
        setUserName(storedName);
      }
      const storedAvatar = localStorage.getItem('userAvatar');
      if (storedAvatar) {
        setUserAvatar(storedAvatar);
      }
      const storedRole = localStorage.getItem('userRole');
      if (storedRole) {
        setUserRole(storedRole);
        if (storedRole === 'Faculty') {
            // Mock data for faculty - in a real app this would come from user profile
            const dept = localStorage.getItem('userDepartment') || 'Computer Science';
            const id = localStorage.getItem('userTeacherId') || 'T-CS-101';
            setUserDepartment(dept);
            setUserTeacherId(id);
        }
      }
    };

    loadUserData();

    const handleStorageChange = () => {
        loadUserData();
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.dispatchEvent(new Event('storage'));
    router.push('/');
  };

  const getDashboardLink = () => {
    switch(userRole) {
        case 'Admin':
            return '/admin-dashboard';
        case 'SuperAdmin':
            return '/super-admin-dashboard';
        case 'Faculty':
            return '/faculty-dashboard';
        case 'Placement Officer':
            return '/placement-officer-dashboard';
        case 'Society Head':
            return '/society-head-dashboard';
        case 'Events Organizer':
            return '/events-organizer-dashboard';
        case 'Library Head':
            return '/library-head-dashboard';
        case 'Student':
        default:
            return '/dashboard';
    }
  }

  const getNav = () => {
    if (userRole === 'Admin' || userRole === 'SuperAdmin') return { Nav: AdminNav, MobileNav: AdminMobileNav };
    if (userRole === 'Faculty') return { Nav: FacultyNav, MobileNav: FacultyMobileNav };
    return { Nav: Nav, MobileNav: MobileNav };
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
            <Button variant="ghost" size="icon" className="rounded-full">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Toggle notifications</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[320px]">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex items-start gap-3">
                <CalendarCheck className="h-5 w-5 mt-1 text-blue-500" />
                <div>
                    <p className="font-medium">Registration Open</p>
                    <p className="text-xs text-muted-foreground">Registration for "Annual Tech Summit" is now open.</p>
                </div>
            </DropdownMenuItem>
             <DropdownMenuItem className="flex items-start gap-3">
                <CircleUser className="h-5 w-5 mt-1 text-green-500" />
                <div>
                    <p className="font-medium">New Society Member</p>
                    <p className="text-xs text-muted-foreground">"Tech Club" has a new member request waiting for approval.</p>
                </div>
            </DropdownMenuItem>
             <DropdownMenuItem className="flex items-center justify-center p-2">
                <p className="text-sm text-muted-foreground">No new notifications</p>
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
            {userRole === 'Faculty' ? (
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{userName}</p>
                        <p className="text-xs leading-none text-muted-foreground">{userDepartment}</p>
                        <p className="text-xs leading-none text-muted-foreground">{userTeacherId}</p>
                    </div>
                </DropdownMenuLabel>
            ) : (
                <DropdownMenuLabel>{userName}</DropdownMenuLabel>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link href="/profile">Profile</Link></DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem asChild><Link href="/support">Support</Link></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
