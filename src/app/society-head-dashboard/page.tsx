
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, DollarSign, PlusCircle, Check, X, Edit, Trash2 } from "lucide-react";
import Link from "next/link";
import { events as initialEvents, societies as initialSocieties, User } from "@/lib/placeholder-data";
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

const initialMembers: Partial<User>[] = [
    { name: "Sagar Ruhil", email: "sagar.ruhil@example.com" },
    { name: "Alex Doe", email: "alex.doe@example.com" },
];

const initialMemberRequests: Partial<User>[] = [
    { name: "Charlie Brown", email: "charlie.brown@example.com" },
    { name: "Diana Prince", email: "diana.prince@example.com" },
];


export default function SocietyHeadDashboard() {
  const { toast } = useToast();
  const [societyName, setSocietyName] = useState('Your Society');
  const [society, setSociety] = useState(initialSocieties.find(s => s.name === 'Debate Society')!);
  const [societyEvents, setSocietyEvents] = useState(initialEvents.filter(e => e.society === societyName));
  const [members, setMembers] = useState(initialMembers);
  const [memberRequests, setMemberRequests] = useState(initialMemberRequests);
  
  useEffect(() => {
    const storedSociety = localStorage.getItem('userSociety');
    if (storedSociety) {
      setSocietyName(storedSociety);
      const currentSociety = initialSocieties.find(s => s.name === storedSociety);
      if (currentSociety) {
        setSociety(currentSociety);
      }
      setSocietyEvents(initialEvents.filter(e => e.society === storedSociety));
    }
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center justify-between">
            <div>
            <h1 className="text-3xl font-headline font-bold">{societyName} Dashboard</h1>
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
              <p className="text-xs text-muted-foreground">+20 since last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{societyEvents.length}</div>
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
                    <CardDescription>Events organized by {societyName}.</CardDescription>
                </CardHeader>
                <CardContent>
                    {societyEvents.length > 0 ? societyEvents.map(event => (
                        <div key={event.id} className="flex flex-wrap items-center justify-between p-3 rounded-lg border mb-4">
                            <div>
                                <p className="font-medium">{event.title}</p>
                                <ClientOnly>
                                    <p className="text-sm text-muted-foreground">{format(new Date(event.date), "MMM d, yyyy 'at' p")}</p>
                                </ClientOnly>
                            </div>
                             <div className="flex items-center gap-2">
                                <p className="text-sm font-semibold">58 Registrations</p>
                                <Button variant="outline" size="sm" asChild><Link href={`/events/${event.id}`}>Manage</Link></Button>
                            </div>
                        </div>
                    )) : (
                        <p className="text-sm text-muted-foreground text-center py-4">No upcoming events.</p>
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
