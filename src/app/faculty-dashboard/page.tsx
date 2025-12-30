
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, LifeBuoy, Calendar } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { type Ticket, type Event } from "@/lib/placeholder-data";
import { collection, query, where, limit, collectionGroup } from "firebase/firestore";
import { ClientOnly } from "@/components/ClientOnly";


export default function FacultyDashboard() {
  const firestore = useFirestore();
  const universityId = 'university-1'; // Hardcoded for now

  const openTicketsQuery = useMemoFirebase(() => 
    query(collection(firestore, `universities/${universityId}/tickets`), where('category', '==', 'Academic'), where('status', '==', 'Open'), limit(3)),
    [firestore, universityId]
  );
  const { data: supportTickets } = useCollection<Ticket>(openTicketsQuery);

  const upcomingEventsQuery = useMemoFirebase(() => 
    query(collectionGroup(firestore, 'events'), limit(3)),
    [firestore]
  );
  const { data: upcomingEvents } = useCollection<Event>(upcomingEventsQuery);


  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div>
          <h1 className="text-3xl font-headline font-bold">Faculty Dashboard</h1>
          <p className="text-muted-foreground">Manage your courses, students, and academic responsibilities.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">My Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground">Active this semester</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">My Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">128</div>
              <p className="text-xs text-muted-foreground">Across all courses</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Student Queries</CardTitle>
              <LifeBuoy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{supportTickets?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Awaiting your response</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingEvents?.length || 0}</div>
              <Link href="/events" className="text-xs text-muted-foreground underline">
                View all campus events
              </Link>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>My Courses</CardTitle>
                    <CardDescription>An overview of your courses for the current semester.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {['Data Structures & Algorithms', 'Operating Systems', 'Database Management', 'Intro to AI'].map(course => (
                         <div key={course} className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <p className="font-medium">{course}</p>
                                <p className="text-sm text-muted-foreground">CS-301 • Mon/Wed 10:00 AM</p>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm">View Roster</Button>
                                <Button variant="default" size="sm">Gradebook</Button>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Student Queries</CardTitle>
                    <CardDescription>Address academic queries from your students.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {supportTickets && supportTickets.length > 0 ? supportTickets.map(ticket => (
                        <div key={ticket.id} className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <p className="font-medium">{ticket.title} <span className="text-muted-foreground font-normal">by {ticket.studentName}</span></p>
                                <ClientOnly>
                                    <p className="text-sm text-muted-foreground">Submitted {ticket.submitted ? formatDistanceToNow(ticket.submitted.toDate(), { addSuffix: true }) : ''}</p>
                                </ClientOnly>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" asChild>
                                  <Link href="/admin/support">Respond</Link>
                                </Button>
                            </div>
                        </div>
                    )) : <p className="text-sm text-muted-foreground text-center py-4">No open academic queries.</p>}
                </CardContent>
            </Card>
        </div>
         <Card>
            <CardHeader>
                <CardTitle>Upcoming Campus Events</CardTitle>
                <CardDescription>Stay informed about what's happening around campus.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {upcomingEvents && upcomingEvents.length > 0 ? upcomingEvents.map(event => (
                    <div key={event.id} className="flex items-center justify-between p-3 rounded-lg border">
                        <div>
                            <p className="font-medium">{event.title} <span className="text-muted-foreground font-normal">by {event.society}</span></p>
                            <ClientOnly>
                                <p className="text-sm text-muted-foreground">{event.date ? formatDistanceToNow(event.date.toDate(), { addSuffix: true }) : ''}</p>
                            </ClientOnly>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/events/${event.id}`}>View Details</Link>
                            </Button>
                        </div>
                    </div>
                )) : <p className="text-sm text-muted-foreground text-center py-4">No upcoming events.</p>}
                 {upcomingEvents && upcomingEvents.length > 0 && (
                    <Link href="/events" className="text-sm font-medium text-primary hover:underline">
                        View all events
                    </Link>
                )}
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
