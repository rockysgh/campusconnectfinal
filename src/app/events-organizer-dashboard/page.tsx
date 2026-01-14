
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, BarChart3, PlusCircle } from "lucide-react";
import Link from "next/link";
import { type Event } from "@/lib/placeholder-data";
import { format } from "date-fns";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collectionGroup, query } from "firebase/firestore";
import { ClientOnly } from "@/components/ClientOnly";
import { Badge } from "@/components/ui/badge";

export default function EventsOrganizerDashboard() {
  const firestore = useFirestore();
  
  const eventsQuery = useMemoFirebase(() => query(collectionGroup(firestore, 'events')), [firestore]);
  const { data: events, isLoading } = useCollection<Event>(eventsQuery);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-headline font-bold">Events Dashboard</h1>
                <p className="text-muted-foreground">Manage all campus-wide events.</p>
            </div>
             <Button size="lg" asChild>
                <Link href="/events/create">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Create New Event
                </Link>
            </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? '...' : events?.length}</div>
              <p className="text-xs text-muted-foreground">This year</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5,432</div>
              <p className="text-xs text-muted-foreground">Across all events</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Busiest Month</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">October</div>
              <p className="text-xs text-muted-foreground">Highest attendance</p>
            </CardContent>
          </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Manage Events</CardTitle>
                <CardDescription>View, edit, or delete campus events.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                {isLoading && <p>Loading events...</p>}
                {events?.map(event => (
                    <div key={event.id} className="flex flex-wrap items-center justify-between p-3 rounded-lg border">
                        <div>
                            <p className="font-medium flex items-center gap-2">
                                {event.title}
                                <Badge 
                                    variant={
                                        event.status === 'Published' ? 'default' : 
                                        event.status === 'Archived' ? 'outline' : 'secondary'
                                    }
                                >
                                    {event.status}
                                </Badge>
                            </p>
                            <ClientOnly>
                              <p className="text-sm text-muted-foreground">{event.date ? format(event.date.toDate(), "PPP p") : ''} • {event.society}</p>
                            </ClientOnly>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">Edit</Button>
                            <Button variant="destructive" size="sm">Delete</Button>
                        </div>
                    </div>
                ))}
                {!isLoading && !events?.length && <p className="text-center py-4 text-muted-foreground">No events found.</p>}
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
