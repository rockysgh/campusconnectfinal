
'use client';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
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
import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle, 
    DialogTrigger,
    DialogDescription
} from "@/components/ui/dialog";
import { type Event, type Announcement, type Job, type Society, type Resource } from '@/lib/placeholder-data';
import { AppHeader } from '@/components/layout/header';
import { useEffect, useState } from 'react';
import { format, formatDistanceToNow } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ClientOnly } from '@/components/ClientOnly';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, limit, query, where, collectionGroup } from 'firebase/firestore';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

export default function Dashboard() {
  const [userName, setUserName] = useState('User');
  const firestore = useFirestore();
  const universityId = 'university-1';
  const { toast } = useToast();

  const eventsQuery = useMemoFirebase(() => query(collectionGroup(firestore, 'events'), limit(3)), [firestore]);
  const { data: events } = useCollection<Event>(eventsQuery);
  
  const announcementsQuery = useMemoFirebase(() => query(collection(firestore, `universities/${universityId}/announcements`), limit(3)), [firestore, universityId]);
  const { data: announcements } = useCollection<Announcement>(announcementsQuery);
  
  const jobsQuery = useMemoFirebase(() => query(collection(firestore, 'jobs'), limit(2)), [firestore]);
  const { data: jobs } = useCollection<Job>(jobsQuery);

  const resourcesQuery = useMemoFirebase(() => query(collection(firestore, `universities/${universityId}/resources`), limit(2)), [firestore, universityId]);
  const { data: resources } = useCollection<Resource>(resourcesQuery);

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  const getEventStatus = (date: any) => {
    if (!date) return { text: "Date TBD", variant: "outline" as const, action: "Details", actionVariant: "outline" as const };
    const eventDate = date.toDate();
    const now = new Date();
    if (eventDate < now) return { text: "Registered", variant: "default" as const, action: "View Ticket", actionVariant: "outline" as const };
    
    if (eventDate.getMonth() === now.getMonth()) return { text: "Registration Open", variant: "secondary" as const, action: "Register", actionVariant: "default" as const };
    return { text: "Coming Soon", variant: "outline" as const, action: "Remind Me", actionVariant: "secondary" as const };
  }
  
  const handleReminderClick = (eventName: string) => {
    toast({
        title: "Reminder Set!",
        description: `We'll notify you about "${eventName}" closer to the date.`
    })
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
                <div className="text-2xl font-bold">{events?.length || 0}</div>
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
                <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">85%</div>
                <Progress value={85} className="h-2 mt-1"/>
                <Link href="#" className="text-xs text-muted-foreground underline mt-2 inline-block">
                    View detailed report
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Job Opportunities</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{jobs?.length || 0}</div>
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
                 {events?.map(event => {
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
                                      {event.date && <p className="text-sm text-muted-foreground">{format(event.date.toDate(), "MMM d, yyyy '•' p")}</p>}
                                    </ClientOnly>
                                </div>
                             </div>
                              <div className="flex items-center gap-4">
                                <Badge variant={status.variant}>{status.text}</Badge>
                                 <Button 
                                    variant={status.actionVariant} 
                                    size="sm"
                                    onClick={status.action === 'Remind Me' ? () => handleReminderClick(event.title) : undefined}
                                    asChild={status.action !== 'Remind Me'}
                                >
                                    {status.action !== 'Remind Me' ? <Link href={`/events/${event.id}`}>{status.action}</Link> : status.action}
                                </Button>
                            </div>
                        </div>
                    )
                 })}
                 {!events?.length && <p className="text-muted-foreground text-center">No upcoming events.</p>}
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
                {announcements?.map(ann => (
                    <Dialog key={ann.id}>
                        <DialogTrigger asChild>
                            <div className="grid gap-1 cursor-pointer hover:bg-muted p-2 rounded-lg">
                                <p className="text-sm font-medium leading-none">{ann.title}</p>
                                <p className="text-sm text-muted-foreground line-clamp-2">{ann.content}</p>
                                <ClientOnly>
                                    {ann.date && <p className="text-xs text-muted-foreground">{format(ann.date.toDate(), "MMM d, yyyy")} • {ann.category}</p>}
                                </ClientOnly>
                            </div>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>{ann.title}</DialogTitle>
                                <DialogDescription>
                                    <Badge variant={ann.category === 'Urgent' ? 'destructive' : 'secondary'}>{ann.category}</Badge>
                                    <ClientOnly>
                                        {ann.date && <span className="ml-2 text-xs text-muted-foreground">{format(ann.date.toDate(), "PPP")}</span>}
                                    </ClientOnly>
                                </DialogDescription>
                            </DialogHeader>
                            <p className="text-sm text-foreground whitespace-pre-wrap py-4">{ann.content}</p>
                        </DialogContent>
                    </Dialog>
                ))}
                 {!announcements?.length && <p className="text-muted-foreground text-center">No announcements.</p>}
                 <Link href="/announcements" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    View all announcements <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
            <Card>
              <CardHeader>
                <CardTitle>Recently Added Resources</CardTitle>
                <CardDescription>
                    New study materials and documents.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                {resources?.map(resource => (
                    <div key={resource.id} className="flex items-center justify-between">
                         <div className="grid gap-1">
                            <Link href="/resources" className="text-sm font-medium leading-none hover:underline">{resource.title}</Link>
                            <p className="text-sm text-muted-foreground">{resource.category} • by {resource.uploadedBy}</p>
                         </div>
                          <Button asChild variant="outline" size="sm">
                            <Link href={resource.fileUrl} target='_blank'>Download</Link>
                          </Button>
                    </div>
                ))}
                 {!resources?.length && <p className="text-muted-foreground text-center">No new resources.</p>}
                  <Link href="/resources" className="text-sm font-medium text-primary hover:underline flex items-center gap-1 mt-4">
                    View all resources <ArrowRight className="h-4 w-4" />
                  </Link>
              </CardContent>
            </Card>
        </main>
      </div>
  );
}

