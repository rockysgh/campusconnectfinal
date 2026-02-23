
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, PlusCircle, Star, ArrowRight, UserPlus, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { type Event, type Society, type User } from "@/lib/placeholder-data";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ClientOnly } from "@/components/ClientOnly";
import { useCollection, useDoc, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc, query, where, limit } from "firebase/firestore";
import Image from "next/image";

export default function SocietyHeadDashboard() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  const universityId = 'university-1';

  const [societyName, setSocietyName] = useState<string | null>(null);
  
  const userDocRef = useMemoFirebase(() => user ? doc(firestore, 'users', user.uid) : null, [firestore, user]);
  const { data: userProfile, isLoading: isUserLoading } = useDoc<User>(userDocRef);

  useEffect(() => {
    if (userProfile?.societyName) {
        setSocietyName(userProfile.societyName);
    }
  }, [userProfile]);

  const societiesQuery = useMemoFirebase(() => 
    societyName ? query(collection(firestore, `universities/${universityId}/societies`), where("name", "==", societyName)) : null, 
    [firestore, universityId, societyName]
  );
  const { data: societies, isLoading: isSocietyLoading } = useCollection<Society>(societiesQuery);
  const society = societies?.[0];

  const societyEventsQuery = useMemoFirebase(() =>
    societyName ? query(collection(firestore, `universities/${universityId}/events`), where("society", "==", societyName), limit(3)) : null,
    [firestore, universityId, societyName]
  );
  const { data: societyEvents } = useCollection<Event>(societyEventsQuery);

  if (isUserLoading || (societyName && isSocietyLoading)) {
    return <div className="flex min-h-screen items-center justify-center">Loading Dashboard...</div>;
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1 space-y-6 p-4 md:p-8 pt-6 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold">{society?.name || "Society"} Dashboard</h1>
            <p className="text-muted-foreground">Manage your club profile, members, and event history.</p>
          </div>
          <Button size="lg" asChild>
            <Link href="/events/create">
              <PlusCircle className="mr-2 h-5 w-5" />
              Create Club Event
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{society?.memberCount || 0}</div>
              <p className="text-xs text-muted-foreground">Active students</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{societyEvents?.length || 0}</div>
              <p className="text-xs text-muted-foreground">In schedule</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Join Requests</CardTitle>
              <UserPlus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Pending review</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Avg. Feedback</CardTitle>
              <Star className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.8</div>
              <p className="text-xs text-muted-foreground">From last 5 events</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Society Profile Summary</CardTitle>
              <CardDescription>Public facing information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative h-32 w-full rounded-lg overflow-hidden bg-muted">
                {society?.logoUrl ? (
                  <Image src={society.logoUrl} alt="Logo" fill className="object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full"><ImageIcon className="h-8 w-8 text-muted-foreground" /></div>
                )}
              </div>
              <div>
                <p className="text-sm font-bold uppercase text-[10px] text-muted-foreground">Description</p>
                <p className="text-xs line-clamp-4">{society?.description}</p>
              </div>
              <Button variant="outline" size="sm" className="w-full" asChild><Link href="/profile">Edit Profile</Link></Button>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Society Events</CardTitle>
                <CardDescription>Track registrations and feedback for your club's events.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild><Link href="/events">View All <ArrowRight className="h-3 w-3 ml-1"/></Link></Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {societyEvents?.map(event => (
                <div key={event.id} className="flex flex-wrap items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{event.title}</p>
                    <ClientOnly>
                      <p className="text-[10px] text-muted-foreground">{event.date ? format(event.date.toDate(), "MMM d, yyyy") : ''}</p>
                    </ClientOnly>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs font-bold">58 Registered</p>
                      <p className="text-[10px] text-green-500">4.9/5.0 Rating</p>
                    </div>
                    <Button variant="outline" size="sm" asChild><Link href={`/events/${event.id}`}>Details</Link></Button>
                  </div>
                </div>
              ))}
              {!societyEvents?.length && <p className="text-center py-10 text-xs text-muted-foreground italic">No events found for this society.</p>}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
