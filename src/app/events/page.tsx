
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { type Event } from '@/lib/placeholder-data';
import { PlusCircle, Ticket, Calendar as CalendarIcon, MapPin, Users, DollarSign, Tag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { format, startOfToday } from 'date-fns';
import { useState, useEffect } from 'react';
import { AppHeader } from '@/components/layout/header';
import { ClientOnly } from '@/components/ClientOnly';
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, orderBy, collectionGroup, where } from 'firebase/firestore';

function EventCard({ event }: { event: Event }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0">
        <Link href={`/events/${event.id}`}>
            <div className="relative">
            <Image
                src={event.imageUrl}
                alt={event.title}
                width={600}
                height={400}
                className="w-full h-48 object-cover"
                data-ai-hint={event.imageHint}
            />
            <div className="absolute top-2 right-2 flex gap-2">
              <Badge variant="secondary">{event.category}</Badge>
              <Badge variant={event.isVirtual ? 'secondary' : 'default'}>
                  {event.isVirtual ? 'Virtual' : 'In-Person'}
              </Badge>
            </div>
            </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-lg font-bold mb-2 truncate">
            <Link href={`/events/${event.id}`} className="hover:underline">
                {event.title}
            </Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground mb-2 h-10">{event.description.substring(0, 75)}{event.description.length > 75 ? '...' : ''}</p>
        <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>{event.society}</span>
            </div>
            <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                <ClientOnly>
                    {event.date && <span>{format(event.date.toDate(), "PPP p")}</span>}
                </ClientOnly>
            </div>
            <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{event.isVirtual ? 'Online' : event.location}</span>
            </div>
        </div>
        <div className="flex justify-between items-center mt-4">
            <div className="flex items-center gap-2 text-lg font-bold text-primary">
                <DollarSign className="h-5 w-5"/>
                <span>{event.price > 0 ? `$${event.price.toFixed(2)}` : 'Free'}</span>
            </div>
          <Button asChild>
            <Link href={`/events/${event.id}`}>
              <Ticket className="mr-2 h-4 w-4" /> Get Ticket
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}


export default function EventsPage() {
  const firestore = useFirestore();
  const { user: authUser } = useUser();
  // Public users should only see published events, but rules require auth in dev
  const eventsQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collectionGroup(firestore, 'events'), where('status', '==', 'Published'), orderBy('date', 'desc'));
  }, [firestore, authUser]);
  const { data: events, isLoading } = useCollection<Event>(eventsQuery);
  
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [pastEvents, setPastEvents] = useState<Event[]>([]);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setUserRole(role);
  }, []);

  useEffect(() => {
    if (events) {
      const today = startOfToday();
      const allEvents = [...events].sort((a, b) => a.date.toMillis() - b.date.toMillis());
      setUpcomingEvents(allEvents.filter(e => e.date.toDate() >= today));
      setPastEvents(allEvents.filter(e => e.date.toDate() < today).sort((a, b) => b.date.toMillis() - a.date.toMillis()));
    }
  }, [events]);


  return (
    <div className="flex min-h-screen w-full flex-col">
            <AppHeader />
            <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-3xl font-headline font-bold">Events</h1>
                    {userRole && ['Admin', 'Faculty', 'Society Head', 'Events Organizer'].includes(userRole) && (
                        <Button size="lg" asChild>
                            <Link href="/events/create">
                                <PlusCircle className="mr-2 h-5 w-5" />
                                Create Event
                            </Link>
                        </Button>
                    )}
                </div>

                {isLoading && <p>Loading events...</p>}

                {!isLoading && events && (
                    <Tabs defaultValue="upcoming" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
                        <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                        <TabsTrigger value="past">Past</TabsTrigger>
                        </TabsList>
                        <TabsContent value="upcoming">
                        <div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
                            {upcomingEvents.map(event => (
                            <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                        {upcomingEvents.length === 0 && (
                            <div className="text-center py-16 text-muted-foreground">
                                <p className="text-lg">No upcoming events.</p>
                                <p>Check back later or create a new event!</p>
                            </div>
                        )}
                        </TabsContent>
                        <TabsContent value="past">
                        <div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
                            {pastEvents.map(event => (
                            <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                        {pastEvents.length === 0 && (
                            <div className="text-center py-16 text-muted-foreground">
                                <p className="text-lg">No past events found.</p>
                            </div>
                        )}
                        </TabsContent>
                    </Tabs>
                )}
            </main>
    </div>
  );
}
