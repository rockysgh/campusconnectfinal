
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, LifeBuoy, Calendar, Megaphone, FileUp, UserCheck } from "lucide-react";
import Link from "next/link";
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
  
  // Mock data for courses
  const myCourses = [
      { id: "CS301", name: "Advanced Algorithms", studentCount: 45},
      { id: "CS402", name: "Compilers", studentCount: 30},
      { id: "CS501", name: "Operating Systems", studentCount: 53},
  ];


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
               <Link href="/faculty/courses" className="text-xs text-muted-foreground underline">
                Active this semester
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">My Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">128</div>
              <Link href="/faculty/students" className="text-xs text-muted-foreground underline">
                Across all courses
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Student Queries</CardTitle>
              <LifeBuoy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{supportTickets?.length || 0}</div>
              <Link href="/support" className="text-xs text-muted-foreground underline">
                Awaiting your response
              </Link>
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
        
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>My Courses</CardTitle>
                    <CardDescription>Quickly manage your courses, students, and attendance.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {myCourses.map(course => (
                        <div key={course.id} className="flex flex-wrap items-center justify-between gap-4 p-3 rounded-lg border">
                            <div>
                                <p className="font-medium">{course.name} <span className="text-muted-foreground">({course.id})</span></p>
                                <p className="text-sm text-muted-foreground">{course.studentCount} Students</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" asChild><Link href="/faculty/students"><Users className="mr-2 h-4 w-4" />Manage Roster</Link></Button>
                                <Button variant="default" size="sm"><UserCheck className="mr-2 h-4 w-4" />Take Attendance</Button>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Post announcements or upload materials.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                     <Link href="/admin/announcements" className="flex flex-col items-center justify-center gap-2 rounded-lg border p-4 text-center hover:bg-accent hover:text-accent-foreground transition-colors h-32">
                        <Megaphone className="h-8 w-8" />
                        <span className="font-medium">Post Announcement</span>
                    </Link>
                     <Link href="/resources" className="flex flex-col items-center justify-center gap-2 rounded-lg border p-4 text-center hover:bg-accent hover:text-accent-foreground transition-colors h-32">
                        <FileUp className="h-8 w-8" />
                        <span className="font-medium">Upload Resources</span>
                    </Link>
                </CardContent>
            </Card>
        </div>
         <Card>
            <CardHeader>
                <CardTitle>Student Academic Queries</CardTitle>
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
                 {supportTickets && supportTickets.length > 0 && (
                    <Link href="/support" className="text-sm font-medium text-primary hover:underline">
                        View all queries
                    </Link>
                )}
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
