
'use client';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  CalendarCheck,
  Megaphone,
  Trophy,
  Users,
  BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle, 
    DialogTrigger,
    DialogDescription
} from "@/components/ui/dialog";
import { events as initialEvents, announcements as initialAnnouncements, jobs as initialJobs, user as initialUser, societies as initialSocieties } from '@/lib/placeholder-data';
import { AppHeader } from '@/components/layout/header';
import { useEffect, useState } from 'react';
import { format, formatDistanceToNow } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ClientOnly } from '@/components/ClientOnly';

export default function Dashboard() {
  const [userName, setUserName] = useState('User');
  const [events, setEvents] = useState(initialEvents);
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [jobs, setJobs] = useState(initialJobs);
  const [societies, setSocieties] = useState(initialSocieties);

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
                 <Link href="/placements" className="text-sm font-medium text-primary hover:underline mt-2 inline-block">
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
                                    <ClientOnly>
                                      <p className="text-sm text-muted-foreground">{format(new Date(event.date), "MMM d, yyyy '•' p")}</p>
                                    </ClientOnly>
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
                {announcements.slice(0,3).map(ann => (
                    <Dialog key={ann.id}>
                        <DialogTrigger asChild>
                            <div className="grid gap-1 cursor-pointer hover:bg-muted p-2 rounded-lg">
                                <p className="text-sm font-medium leading-none">{ann.title}</p>
                                <p className="text-sm text-muted-foreground line-clamp-2">{ann.content}</p>
                                <ClientOnly>
                                    <p className="text-xs text-muted-foreground">{format(new Date(ann.date), "MMM d, yyyy")} • {ann.category}</p>
                                </ClientOnly>
                            </div>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>{ann.title}</DialogTitle>
                                <DialogDescription>
                                    <Badge variant={ann.category === 'Urgent' ? 'destructive' : 'secondary'}>{ann.category}</Badge>
                                    <ClientOnly>
                                        <span className="ml-2 text-xs text-muted-foreground">{format(new Date(ann.date), "PPP")}</span>
                                    </ClientOnly>
                                </DialogDescription>
                            </DialogHeader>
                            <p className="text-sm text-foreground whitespace-pre-wrap py-4">{ann.content}</p>
                        </DialogContent>
                    </Dialog>
                ))}
                 <Link href="/announcements" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    View all announcements <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
           <div className="grid gap-4 md:gap-8 lg:grid-cols-3 mt-4">
            <Card>
                <CardHeader>
                    <CardTitle>Placement Opportunities</CardTitle>
                    <CardDescription>Latest job and internship openings</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                    {jobs.slice(0, 2).map(job => (
                        <div key={job.id} className="grid gap-1">
                            <h3 className="font-semibold">{job.title}</h3>
                            <p className="text-sm text-primary">{job.company} <span className="text-muted-foreground">• {job.location}</span></p>
                             <ClientOnly>
                                <p className="text-xs text-muted-foreground">
                                    Posted {formatDistanceToNow(new Date(job.postedDate), { addSuffix: true })} • Deadline: {format(new Date(new Date(job.postedDate).setDate(new Date(job.postedDate).getDate() + 10)), 'MMM d')}
                                </p>
                            </ClientOnly>
                        </div>
                    ))}
                    <Link href="/placements" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                        View all opportunities <ArrowRight className="h-4 w-4" />
                    </Link>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Society Spotlight</CardTitle>
                    <CardDescription>Active clubs and organizations</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                    {societies.slice(0,2).map((society, index) => (
                         <div key={society.id} className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                 <Avatar>
                                    <AvatarImage src={society.logoUrl} alt={society.name} data-ai-hint={society.logoHint} />
                                    <AvatarFallback>{society.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h3 className="font-semibold">{society.name}</h3>
                                    <p className="text-sm text-muted-foreground">{index === 0 ? "Recruiting new members" : "Auditions for spring play"}</p>
                                </div>
                            </div>
                            <Button variant="outline" size="sm">{index === 0 ? "Apply" : "Details"}</Button>
                        </div>
                    ))}
                    <Link href="/societies" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                        Explore all societies <ArrowRight className="h-4 w-4" />
                    </Link>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Resource Center</CardTitle>
                    <CardDescription>Study materials and academic resources</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                    <div className="grid gap-1">
                        <h3 className="font-semibold">Data Structures & Algorithms</h3>
                        <p className="text-sm text-muted-foreground">Complete lecture notes and practice problems for CS301.</p>
                        <ClientOnly>
                            <p className="text-xs text-muted-foreground">Uploaded by Prof. Johnson • Mar 10</p>
                        </ClientOnly>
                    </div>
                     <div className="grid gap-1">
                        <h3 className="font-semibold">Research Methodology Guide</h3>
                        <p className="text-sm text-muted-foreground">Comprehensive guide for final year research projects.</p>
                        <ClientOnly>
                            <p className="text-xs text-muted-foreground">Uploaded by Research Office • Feb 28</p>
                        </ClientOnly>
                    </div>
                    <Link href="/resources" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                        Browse all resources <ArrowRight className="h-4 w-4" />
                    </Link>
                </CardContent>
            </Card>
          </div>
        </main>
      </div>
  );
}
