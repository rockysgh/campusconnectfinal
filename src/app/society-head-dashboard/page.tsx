'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, DollarSign, PlusCircle, Check, X, Edit, Trash2, AlertCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { type Event, type Society, type User } from "@/lib/placeholder-data";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
  DialogDescription
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ClientOnly } from "@/components/ClientOnly";
import { useCollection, useDoc, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc, query, where, updateDoc, addDoc } from "firebase/firestore";

export default function SocietyHeadDashboard() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  const universityId = 'university-1';

  const [societyName, setSocietyName] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);
  
  // Fetch the user profile to double-check societyName
  const userDocRef = useMemoFirebase(() => user ? doc(firestore, 'users', user.uid) : null, [firestore, user]);
  const { data: userProfile, isLoading: isUserLoading } = useDoc<User>(userDocRef);

  useEffect(() => {
    const storedSociety = localStorage.getItem('userSociety');
    if (storedSociety) {
        setSocietyName(storedSociety);
    } else if (userProfile?.societyName) {
        setSocietyName(userProfile.societyName);
        localStorage.setItem('userSociety', userProfile.societyName);
    }
  }, [userProfile]);

  const societiesQuery = useMemoFirebase(() => 
    societyName ? query(collection(firestore, `universities/${universityId}/societies`), where("name", "==", societyName)) : null, 
    [firestore, universityId, societyName]
  );
  const { data: societies, isLoading: isSocietyLoading } = useCollection<Society>(societiesQuery);
  const society = societies?.[0];

  const societyEventsQuery = useMemoFirebase(() =>
    societyName ? query(collection(firestore, `universities/${universityId}/events`), where("society", "==", societyName)) : null,
    [firestore, universityId, societyName]
  );
  const { data: societyEvents, isLoading: isEventsLoading } = useCollection<Event>(societyEventsQuery);

  const handleInitializeSociety = async () => {
    if (!societyName) return;
    setIsInitializing(true);
    try {
        const societiesColRef = collection(firestore, `universities/${universityId}/societies`);
        await addDoc(societiesColRef, {
            name: societyName,
            description: `Welcome to the ${societyName}! Edit this description to tell students more about your club.`,
            logoUrl: `https://picsum.photos/seed/${societyName}/400/200`,
            logoHint: "club logo",
            memberCount: 1,
            members: { [user!.uid]: 'owner' }
        });
        toast({ title: "Society Initialized!", description: `Your profile for "${societyName}" has been created.` });
    } catch (error: any) {
        toast({ title: "Initialization Failed", description: error.message, variant: "destructive" });
    } finally {
        setIsInitializing(false);
    }
  };

  if (isUserLoading || (societyName && isSocietyLoading)) {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <AppHeader />
            <main className="flex flex-1 flex-col items-center justify-center gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
                <div className="flex flex-col items-center gap-2">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                    <p className="text-muted-foreground animate-pulse">Loading dashboard...</p>
                </div>
            </main>
        </div>
    );
  }

  // Case: No society name assigned to the user profile
  if (!societyName) {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <AppHeader />
            <main className="flex flex-1 flex-col items-center justify-center gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
                <Card className="max-w-md w-full">
                    <CardHeader className="text-center">
                        <div className="mx-auto w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center mb-4">
                            <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-500" />
                        </div>
                        <CardTitle>Missing Society Assignment</CardTitle>
                        <CardDescription>
                            Your account is designated as a Society Head, but no specific society has been assigned to you yet.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Please update your profile or contact an administrator to set your society name.
                        </p>
                        <Button asChild variant="outline" className="w-full">
                            <Link href="/profile">Update Profile</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
  }

  // Case: Society name exists in profile, but no document exists in the collection
  if (!society && !isSocietyLoading) {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <AppHeader />
            <main className="flex flex-1 flex-col items-center justify-center gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
                <Card className="max-w-md w-full border-dashed border-2">
                    <CardHeader className="text-center">
                        <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                            <Sparkles className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>Welcome, Society Head!</CardTitle>
                        <CardDescription>
                            Your account is linked to "<strong>{societyName}</strong>", but the society's public profile hasn't been created yet.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Initialize your society's profile now to start creating events and recruiting members.
                        </p>
                        <Button onClick={handleInitializeSociety} className="w-full" disabled={isInitializing}>
                            {isInitializing ? "Initializing..." : "Initialize Society Profile"}
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center justify-between">
            <div>
            <h1 className="text-3xl font-headline font-bold">{society?.name} Dashboard</h1>
            <p className="text-muted-foreground">Manage your society's members, events, and profile.</p>
            </div>
             <Button size="lg" asChild>
                <Link href="/events/create">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Create Event
                </Link>
            </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{society?.memberCount || 0}</div>
              <p className="text-xs text-muted-foreground">+2 since last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{societyEvents?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Manage your events</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Budget</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$1,250</div>
              <p className="text-xs text-muted-foreground">Remaining for this semester</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">No new applications</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-1">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Manage Society</CardTitle>
                        <CardDescription>Update your society's profile.</CardDescription>
                    </div>
                     <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="icon"><Edit className="h-4 w-4" /></Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Edit Society Profile</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="society-name">Society Name</Label>
                                    <Input id="society-name" defaultValue={society?.name} disabled />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="society-description">Description</Label>
                                    <Textarea id="society-description" defaultValue={society?.description} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="society-logo">Logo URL</Label>
                                    <Input id="society-logo" defaultValue={society?.logoUrl} />
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                <Button>Save Changes</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">{society?.description}</p>
                        <Badge>Recruiting</Badge>
                    </div>
                </CardContent>
            </Card>
             <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Upcoming Society Events</CardTitle>
                    <CardDescription>Events organized by {society?.name}.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isEventsLoading ? <p className="text-center py-4 text-muted-foreground">Loading events...</p> : (
                        societyEvents && societyEvents.length > 0 ? societyEvents.map(event => (
                            <div key={event.id} className="flex flex-wrap items-center justify-between p-3 rounded-lg border mb-4">
                                <div>
                                    <p className="font-medium">{event.title}</p>
                                    <ClientOnly>
                                        <p className="text-sm text-muted-foreground">{event.date ? format(event.date.toDate(), "MMM d, yyyy 'at' p") : ''}</p>
                                    </ClientOnly>
                                </div>
                                 <div className="flex items-center gap-2">
                                    <p className="text-sm font-semibold">58 Registrations</p>
                                    <Button variant="outline" size="sm" asChild><Link href={`/events/${event.id}`}>Manage</Link></Button>
                                </div>
                            </div>
                        )) : (
                            <p className="text-sm text-muted-foreground text-center py-4">No upcoming events.</p>
                        )
                    )}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
