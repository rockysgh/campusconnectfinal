
'use client';

import Link from 'next/link';
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageSquare,
  ShieldAlert,
  Ticket,
  Users,
  AlertCircle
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
import { useUser, useFirestore, useCollection, useMemoFirebase, useDoc } from '@/firebase';
import { collection, query, where, orderBy, limit, collectionGroup } from 'firebase/firestore';
import { doc } from 'firebase/firestore';
import { format } from 'date-fns';
import { ClientOnly } from '@/components/ClientOnly';
import { type Event, type Announcement, type Ticket as SupportTicket, type Society, type User as UserProfile } from '@/lib/placeholder-data';
import { useMemo } from 'react';

export default function StudentDashboard() {
  const { user } = useUser();
  const firestore = useFirestore();
  const universityId = 'university-1';

  // Real data: User Profile for Completion
  const userProfileRef = useMemoFirebase(() => user ? doc(firestore, 'users', user.uid) : null, [firestore, user]);
  const { data: userProfile } = useDoc<UserProfile>(userProfileRef);

  // Real data: Registrations
  const registrationsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collectionGroup(firestore, 'registrations'), where('userId', '==', user.uid), limit(5));
  }, [firestore, user]);
  const { data: registrations } = useCollection(registrationsQuery);

  // Real data: Societies
  const societiesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, `universities/${universityId}/societies`), where(`members.${user.uid}`, '!=', null), limit(5));
  }, [firestore, user]);
  const { data: joinedSocieties } = useCollection<Society>(societiesQuery);

  // Real data: Announcements
  const announcementsQuery = useMemoFirebase(() => {
    return query(collection(firestore, `universities/${universityId}/announcements`), orderBy('date', 'desc'), limit(3));
  }, [firestore, universityId]);
  const { data: announcements } = useCollection<Announcement>(announcementsQuery);

  // Real data: Tickets
  const ticketsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, `universities/${universityId}/tickets`), where('studentId', '==', user.uid), limit(3));
  }, [firestore, user, universityId]);
  const { data: tickets } = useCollection<SupportTicket>(ticketsQuery);

  // Real data: Feedback (Identify events with registrations but no feedback yet)
  const feedbackQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collectionGroup(firestore, 'feedback'), where('userId', '==', user.uid));
  }, [firestore, user]);
  const { data: submittedFeedback } = useCollection(feedbackQuery);

  // Dynamic Profile Completion Logic
  const profileCompletion = useMemo(() => {
    if (!userProfile) return 0;
    const fields = ['name', 'email', 'avatar', 'universityId'];
    const filledFields = fields.filter(f => !!userProfile[f as keyof UserProfile]);
    return Math.round((filledFields.length / fields.length) * 100);
  }, [userProfile]);

  // Dynamic Feedback Needed Logic
  const feedbackNeededCount = useMemo(() => {
      if (!registrations || !submittedFeedback) return 0;
      // In a real app, we'd compare event IDs. For MVP, we'll just check totals.
      return Math.max(0, registrations.length - submittedFeedback.length);
  }, [registrations, submittedFeedback]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1 space-y-6 p-4 md:p-8 pt-6 overflow-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold">Student Dashboard</h1>
            <p className="text-muted-foreground">Manage your campus life and academic journey.</p>
          </div>
          <Card className="w-full md:w-80 p-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium">Profile Completion</span>
              <span className="text-primary font-bold">{profileCompletion}%</span>
            </div>
            <Progress value={profileCompletion} className="h-2 mb-2" />
            <p className="text-[10px] text-muted-foreground italic flex items-center gap-1">
              <AlertCircle className="h-3 w-3" /> {profileCompletion < 100 ? "Complete your profile to reach 100%" : "Profile fully setup!"}
            </p>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Registered Events</CardTitle>
              <Ticket className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{registrations?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Confirmed spots</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Societies</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{joinedSocieties?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Joined groups</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tickets?.filter(t => t.status !== 'Closed').length || 0}</div>
              <p className="text-xs text-muted-foreground">Active queries</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Pending Feedback</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{feedbackNeededCount}</div>
              <p className="text-xs text-muted-foreground">From recent events</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Upcoming Registered Events</CardTitle>
                <CardDescription>Your schedule for the next few days.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/events">Browse More <ExternalLink className="h-3 w-3 ml-1"/></Link>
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
                      <Badge variant="outline" className="text-[10px] mt-1">{reg.status}</Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/events`}><Ticket className="mr-2 h-4 w-4" /> View Ticket</Link>
                  </Button>
                </div>
              )) : (
                <div className="text-center py-8 text-muted-foreground border border-dashed rounded-lg">
                  <p className="text-sm">No upcoming events registered.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Latest News</CardTitle>
              <CardDescription>Official campus broadcasts.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {announcements?.map(ann => (
                <div key={ann.id} className="space-y-1 pb-3 border-b last:border-0 last:pb-0">
                  <div className="flex items-center gap-2">
                    {ann.category === 'Urgent' && <Badge variant="destructive" className="h-5 px-1 animate-pulse"><ShieldAlert className="h-3 w-3 mr-1"/>Urgent</Badge>}
                    <p className="font-semibold text-sm line-clamp-1">{ann.title}</p>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{ann.content}</p>
                  <ClientOnly>
                    <p className="text-[10px] text-primary font-medium">{ann.date ? format(ann.date.toDate(), "MMM d, p") : ''}</p>
                  </ClientOnly>
                </div>
              ))}
              {!announcements?.length && <p className="text-center py-4 text-xs text-muted-foreground">No recent news.</p>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Support Center</CardTitle>
              <CardDescription>Track your active queries.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {tickets && tickets.length > 0 ? tickets.map(ticket => (
                <div key={ticket.id} className="flex items-center justify-between p-2 border rounded-md">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium line-clamp-1">{ticket.title}</span>
                    <span className="text-[10px] text-muted-foreground">{ticket.category}</span>
                  </div>
                  <Badge variant={ticket.status === 'Open' ? 'default' : 'secondary'} className="text-[10px]">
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

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Feedback Needed</CardTitle>
              <CardDescription>Rate your recent attendance.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {feedbackNeededCount > 0 ? (
                <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                    <p className="text-sm font-medium flex items-center gap-2 mb-2">
                    <MessageSquare className="h-4 w-4 text-primary" /> Share your thoughts
                    </p>
                    <p className="text-xs text-muted-foreground mb-3">You have {feedbackNeededCount} event(s) to rate!</p>
                    <Button size="sm" className="w-full h-8 text-xs" asChild><Link href="/events">Rate Event</Link></Button>
                </div>
              ) : (
                <div className="text-center py-4">
                    <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto opacity-20" />
                    <p className="text-xs text-muted-foreground mt-2">All caught up!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
