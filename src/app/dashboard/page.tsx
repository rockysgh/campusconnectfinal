
'use client';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  Megaphone,
  Trophy,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { events, announcements, jobs, user } from '@/lib/placeholder-data';
import { AppHeader } from '@/components/layout/header';
import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

export default function Dashboard() {
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }

    const handleStorageChange = () => {
        const newName = localStorage.getItem('userName');
        if (newName) {
            setUserName(newName);
        }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const getEventStatus = (date: string) => {
    const eventDate = new Date(date);
    const now = new Date();
    if (eventDate < now) return { text: "Registered", variant: "default" as const, action: "View Ticket", actionVariant: "outline" as const };
    
    // For demonstration, let's have varied statuses
    if (eventDate.getMonth() === now.getMonth()) return { text: "Registration Open", variant: "secondary" as const, action: "Register", actionVariant: "default" as const };
    return { text: "Coming Soon", variant: "outline" as const, action: "Remind Me", actionVariant: "secondary" as const };
  }


  return (
    <div className="flex min-h-screen w-full flex-col">
        <AppHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
          <div>
            <h1 className="text-3xl font-headline font-bold">Welcome back, {userName.split(' ')[0]}!</h1>
            <p className="text-muted-foreground">Here's what's happening on campus today.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Upcoming Events
                </CardTitle>
                <CalendarCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{events.length}</div>
                <p className="text-xs text-muted-foreground">
                  +2 from last week
                </p>
                 <Link href="/events" className="text-sm font-medium text-primary hover:underline mt-2 inline-block">
                    View all events
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Society Applications</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">
                  Pending responses
                </p>
                <Link href="#" className="text-sm font-medium text-primary hover:underline mt-2 inline-block">
                    View applications
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Job Opportunities</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{jobs.length}</div>
                <p className="text-xs text-muted-foreground">
                    +8 new this week
                </p>
                 <Link href="#" className="text-sm font-medium text-primary hover:underline mt-2 inline-block">
                    Browse opportunities
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Campus Points</CardTitle>
                <Trophy className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">750</div>
                <p className="text-xs text-muted-foreground">
                  Rank #12 in your department
                </p>
                <Link href="#" className="text-sm font-medium text-primary hover:underline mt-2 inline-block">
                    View leaderboard
                </Link>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>
                    Don't miss out on these exciting campus events
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                 {events.slice(0, 3).map(event => {
                    const status = getEventStatus(event.date);
                    return (
                        <div key={event.id} className="flex flex-wrap items-center justify-between gap-4">
                             <div className="flex items-center gap-4">
                                <Image 
                                    src={event.imageUrl}
                                    alt={event.title}
                                    width={64}
                                    height={64}
                                    className="rounded-md object-cover h-16 w-16 bg-muted"
                                    data-ai-hint={event.imageHint}
                                />
                                <div className="grid gap-1">
                                    <p className="text-sm font-medium leading-none">{event.title}</p>
                                    <p className="text-sm text-muted-foreground">{format(new Date(event.date), "MMM d, yyyy '•' p")}</p>
                                </div>
                             </div>
                              <div className="flex items-center gap-4">
                                <Badge variant={status.variant}>{status.text}</Badge>
                                <Button variant={status.actionVariant} size="sm">{status.action}</Button>
                            </div>
                        </div>
                    )
                 })}
                  <Link href="/events" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    View all events <ArrowRight className="h-4 w-4" />
                  </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                    <CardTitle>Announcements</CardTitle>
                    <CardDescription>
                    Latest updates from the administration
                    </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="grid gap-6">
                {announcements.map(ann => (
                    <div key={ann.id} className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{ann.title}</p>
                        <p className="text-sm text-muted-foreground line-clamp-2">{ann.content}</p>
                        <p className="text-xs text-muted-foreground">{format(new Date(ann.date), "MMM d, yyyy")} • {ann.category}</p>
                    </div>
                ))}
                 <Link href="#" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    View all announcements <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
  );
}
