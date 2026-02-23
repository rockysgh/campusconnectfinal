'use client';

import Link from 'next/link';
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageSquare,
  MoreVertical,
  ShieldAlert,
  Ticket,
  UserCheck,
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
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { AppHeader } from '@/components/layout/header';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, limit, collectionGroup } from 'firebase/firestore';
import { format } from 'date-fns';
import { ClientOnly } from '@/components/ClientOnly';
import { type Event, type Announcement, type Ticket as SupportTicket, type Society } from '@/lib/placeholder-data';

export default function StudentDashboard() {
  const { user } = useUser();
  const firestore = useFirestore();
  const universityId = 'university-1';

  // 1. Fetch Registered Events (Across all events for this user)
  const registrationsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collectionGroup(firestore, 'registrations'), where('userId', '==', user.uid), limit(5));
  }, [firestore, user]);
  const { data: registrations } = useCollection(registrationsQuery);

  // 2. Fetch Societies Joined
  const societiesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, `universities/${universityId}/societies`), where(`members.${user.uid}`, 'in', ['owner', 'admin', 'member']), limit(5));
  }, [firestore, user]);
  const { data: joinedSocieties } = useCollection<Society>(societiesQuery);

  // 3. Fetch Latest Announcements
  const announcementsQuery = useMemoFirebase(() => {
    return query(collection(firestore, `universities/${universityId}/announcements`), orderBy('date', 'desc'), limit(3));
  }, [firestore]);
  const { data: announcements } = useCollection<Announcement>(announcementsQuery);

  // 4. Fetch Support Tickets
  const ticketsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, `universities/${universityId}/tickets`), where('studentId', '==', user.uid), limit(3));
  }, [firestore, user]);
  const { data: tickets } = useCollection<SupportTicket>(ticketsQuery);

  // Simulated Profile Completion
  const profileCompletion = 65; 

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1 space-y-6 p-4 md:p-8 pt-6 overflow-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold">Student Dashboard</h1>
            <p className="text-muted-foreground">Manage your campus life and academic journey.</p>
          </div>
          <div className="w-full md:w-72 space-y-2">
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">Profile Completion</span>
              <span className="text-muted-foreground">{profileCompletion}%</span>
            </div>
            <Progress value={profileCompletion} className="h-2" />
            <p className="text-[10px] text-muted-foreground text-right italic">Add your resume to hit 100% later</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          
          {/* Section: Upcoming Registered Events */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Upcoming Registered Events</CardTitle>
                <CardDescription>Your schedule for the next few days.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/events" className="flex items-center gap-1">View All <ExternalLink className="h-3 w-3"/></Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {registrations && registrations.length > 0 ? registrations.map((reg: any) => (
                <div key={reg.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-2 rounded-md">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Registered for Event</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" /> Status: {reg.status === 'attended' ? 'Attended' : 'Registered'}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/events`}>
                      <Ticket className="mr-2 h-4 w-4" /> Ticket Link
                    </Link>
                  </Button>
                </div>
              )) : (
                <div className="text-center py-8 text-muted-foreground bg-muted/20 rounded-lg border border-dashed">
                  <p className="text-sm">You haven't registered for any events yet.</p>
                  <Button variant="link" asChild><Link href="/events">Browse Events</Link></Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Section: Latest News / Announcements */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Latest News</CardTitle>
              <CardDescription>Official campus broadcasts.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {announcements?.map(ann => (
                <div key={ann.id} className="space-y-1 pb-3 border-b last:border-0 last:pb-0">
                  <div className="flex items-center gap-2">
                    {ann.category === 'Urgent' && <Badge variant="destructive" className="animate-pulse px-1"><ShieldAlert className="h-3 w-3 mr-1"/>Emergency</Badge>}
                    <p className="font-semibold text-sm line-clamp-1">{ann.title}</p>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{ann.content}</p>
                  <ClientOnly>
                    <p className="text-[10px] text-primary font-medium">{ann.date ? format(ann.date.toDate(), "MMM d, p") : ''}</p>
                  </ClientOnly>
                </div>
              ))}
              {!announcements?.length && <p className="text-center py-4 text-xs text-muted-foreground">No recent announcements.</p>}
            </CardContent>
          </Card>

          {/* Section: Societies */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">My Societies</CardTitle>
              <CardDescription>Clubs you've joined.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {joinedSocieties && joinedSocieties.length > 0 ? joinedSocieties.map(soc => (
                <div key={soc.id} className="flex items-center justify-between p-2 border rounded-md">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{soc.name}</span>
                  </div>
                  <Badge variant="secondary" className="text-[10px]">Active</Badge>
                </div>
              )) : (
                <p className="text-center py-4 text-xs text-muted-foreground italic">Connect with like-minded peers in societies.</p>
              )}
              <Button variant="outline" className="w-full text-xs" asChild>
                <Link href="/societies">Explore Societies</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Section: Support Ticket Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Support Center</CardTitle>
              <CardDescription>Track your queries.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {tickets && tickets.length > 0 ? tickets.map(ticket => (
                <div key={ticket.id} className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium line-clamp-1">{ticket.title}</span>
                    <span className="text-[10px] text-muted-foreground">{ticket.category}</span>
                  </div>
                  <Badge variant={ticket.status === 'Open' ? 'default' : ticket.status === 'In Progress' ? 'secondary' : 'outline'} className="text-[10px]">
                    {ticket.status}
                  </Badge>
                </div>
              )) : (
                <p className="text-center py-4 text-xs text-muted-foreground">No active support tickets.</p>
              )}
              <Button variant="outline" className="w-full text-xs" asChild>
                <Link href="/support">Open New Ticket</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Section: Feedback Requests */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Feedback Needed</CardTitle>
              <CardDescription>Rate your experience.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {registrations?.filter((r: any) => r.status === 'attended').slice(0, 2).map((reg: any) => (
                <div key={reg.id} className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                  <p className="text-sm font-medium flex items-center gap-2 mb-2">
                    <MessageSquare className="h-4 w-4 text-primary" /> Share your thoughts
                  </p>
                  <p className="text-xs text-muted-foreground mb-3">Help us improve campus events by providing feedback for your recent attendance.</p>
                  <Button size="sm" className="w-full h-8 text-xs">Rate Event</Button>
                </div>
              ))}
              {(!registrations || registrations.filter((r: any) => r.status === 'attended').length === 0) && (
                <div className="text-center py-4 space-y-2">
                  <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto opacity-20" />
                  <p className="text-xs text-muted-foreground">All caught up! No pending feedback.</p>
                </div>
              )}
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
