
'use client';
import { Bell, Menu, Package2, Search } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { MobileNav, Nav } from './nav';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export function AppHeader() {
  const router = useRouter();
  const [userName, setUserName] = useState('User');
  const [userAvatar, setUserAvatar] = useState('https://picsum.photos/seed/user1/100/100');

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
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userAvatar');
    window.dispatchEvent(new Event('storage'));
    router.push('/');
  };

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-4 lg:px-6 sticky top-0 z-30">
        <div className="flex items-center gap-2">
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle navigation menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="left" className="flex flex-col">
                    <MobileNav />
                </SheetContent>
            </Sheet>
            <Link href="/dashboard" className="flex items-center gap-2 font-headline font-semibold text-primary">
                <Package2 className="h-6 w-6" />
                <span className="hidden sm:inline-block">Campus Connect</span>
            </Link>
        </div>
        
        <div className="hidden md:flex flex-1 justify-center">
            <Nav />
        </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="relative flex-1 hidden sm:block max-w-xs">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="pl-8 w-full"
            />
          </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Toggle notifications</span>
        </Button>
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
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
