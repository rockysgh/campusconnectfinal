
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, DollarSign, PlusCircle, Check, X, Edit, Trash2, AlertCircle } from "lucide-react";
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
import { collection, doc, query, where, updateDoc } from "firebase/firestore";

export default function SocietyHeadDashboard() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  const universityId = 'university-1';

  const [societyName, setSocietyName] = useState<string | null>(null);
  const [isStorageLoaded, setIsStorageLoaded] = useState(false);
  
  useEffect(() => {
    const storedSociety = localStorage.getItem('userSociety');
    setSocietyName(storedSociety);
    setIsStorageLoaded(true);
  }, []);

  // Fetch the user profile to double-check societyName if storage is empty
  const userDocRef = useMemoFirebase(() => user ? doc(firestore, 'users', user.uid) : null, [firestore, user]);
  const { data: userProfile } = useDoc<User>(userDocRef);

  useEffect(() => {
    if (userProfile?.societyName && !societyName) {
        setSocietyName(userProfile.societyName);
        localStorage.setItem('userSociety', userProfile.societyName);
    }
  }, [userProfile, societyName]);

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

  const [members, setMembers] = useState<Partial<User>[]>([]);
  const [memberRequests, setMemberRequests] = useState<Partial<User>[]>([]);

  // Mocked member data until we have a proper user-society link
  useEffect(() => {
    if (society) {
        const mockMembers = Object.keys(society.members || {}).map(uid => ({ id: uid, name: `Member ${uid.substring(0,4)}`, email: `member-${uid.substring(0,4)}@example.com`}));
        setMembers(mockMembers);
    }
  }, [society]);

  if (!isStorageLoaded || isSocietyLoading) {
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

  if (!societyName || (!isSocietyLoading && !society)) {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <AppHeader />
            <main className="flex flex-1 flex-col items-center justify-center gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
                <Card className="max-w-md w-full">
                    <CardHeader className="text-center">
                        <div className="mx-auto w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center mb-4">
                            <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-500" />
                        </div>
                        <CardTitle>Society Profile Not Found</CardTitle>
                        <CardDescription>
                            We couldn't find a society associated with your account.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center space-y-4">
                        <p className="text-sm text-muted-foreground">
                            If you are a Society Head, please ensure your society name is set correctly in your user profile or contact an administrator.
                        </p>
                        <Button asChild variant="outline" className="w-full">
                            <Link href="/profile">Go to Profile</Link>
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
            <h1 className="text-3xl font-headline font-bold">{society.name} Dashboard</h1>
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
              <div className="text-2xl font-bold">{society.memberCount}</div>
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
              <CardTitle className="text-sm font-medium">Member Requests</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{memberRequests.length}</div>
              <Link href="#member-requests" className="text-xs text-muted-foreground underline">
                New applications to review
              </Link>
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
                                    <Input id="society-name" defaultValue={society.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="society-description">Description</Label>
                                    <Textarea id="society-description" defaultValue={society.description} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="society-logo">Logo URL</Label>
                                    <Input id="society-logo" defaultValue={society.logoUrl} />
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
                        <p className="text-sm text-muted-foreground">{society.description}</p>
                        <Badge>Recruiting</Badge>
                    </div>
                </CardContent>
            </Card>
             <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Upcoming Society Events</CardTitle>
                    <CardDescription>Events organized by {society.name}.</CardDescription>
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
        <div className="grid gap-6 md:grid-cols-2">
             <Card id="member-requests">
                <CardHeader>
                    <CardTitle>Member Requests</CardTitle>
                    <CardDescription>Review and approve new member applications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {memberRequests.map(user => (
                        <div key={user.email} className="flex flex-wrap items-center justify-between p-3 rounded-lg border">
                            <div>
                                <div className="font-medium">{user.name}</div>
                                <div className="text-sm text-muted-foreground">{user.email}</div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="icon" className="h-8 w-8 border-green-500 text-green-500 hover:bg-green-500 hover:text-white">
                                    <Check className="h-4 w-4" />
                                </Button>
                                <Button variant="destructive" size="icon" className="h-8 w-8">
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                    {memberRequests.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No new member requests.</p>}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Manage Members</CardTitle>
                    <CardDescription>View and manage current society members.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {members.map(member => (
                        <div key={member.email} className="flex flex-wrap items-center justify-between p-3 rounded-lg border">
                            <div>
                                <p className="font-medium">{member.name}</p>
                                <p className="text-sm text-muted-foreground">{member.email}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                 <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Are you sure?</DialogTitle>
                                            <DialogDescription>
                                                This will permanently remove {member.name} from the society.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <DialogFooter>
                                            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                            <DialogClose asChild><Button variant="destructive">Remove</Button></DialogClose>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
