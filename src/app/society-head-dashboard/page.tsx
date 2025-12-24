
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, Megaphone, DollarSign, PlusCircle, LifeBuoy } from "lucide-react";
import Link from "next/link";
import { events } from "@/lib/placeholder-data";
import { format, formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

const supportTickets = [
    { id: 'tkt-5', title: 'Reimbursement for event supplies', category: 'Finance', status: 'Open' as const, submitted: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), student: "Sagar Ruhil" },
];

export default function SocietyHeadDashboard() {
  const [societyName, setSocietyName] = useState('Your Society');
  
  useEffect(() => {
    const storedSociety = localStorage.getItem('userSociety');
    if (storedSociety) {
      setSocietyName(storedSociety);
    }

    const handleStorageChange = () => {
        const newSociety = localStorage.getItem('userSociety');
        if (newSociety) {
            setSocietyName(newSociety);
        }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const societyEvents = events.filter(e => e.society === societyName);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center justify-between">
            <div>
            <h1 className="text-3xl font-headline font-bold">{societyName} Dashboard</h1>
            <p className="text-muted-foreground">Manage your society's members, events, and finances.</p>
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
              <div className="text-2xl font-bold">150</div>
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
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">New applications to review</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-1">
                <CardHeader>
                    <CardTitle>Upcoming Society Events</CardTitle>
                    <CardDescription>Events organized by {societyName}.</CardDescription>
                </CardHeader>
                <CardContent>
                    {societyEvents.map(event => (
                        <div key={event.id} className="flex items-center justify-between p-3 rounded-lg border mb-4">
                            <div>
                                <p className="font-medium">{event.title}</p>
                                <p className="text-sm text-muted-foreground">{format(new Date(event.date), "MMM d, yyyy 'at' p")}</p>
                            </div>
                             <div className="flex items-center gap-2">
                                <p className="text-sm font-semibold">58 Registrations</p>
                                <Button variant="outline" size="sm">Manage</Button>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Card className="lg:col-span-1">
                <CardHeader>
                    <CardTitle>Manage Members</CardTitle>
                    <CardDescription>View and manage society members.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <p>Sagar Ruhil</p>
                            <Button variant="destructive" size="sm">Remove</Button>
                        </div>
                         <div className="flex items-center justify-between">
                            <p>Alex Doe</p>
                            <Button variant="destructive" size="sm">Remove</Button>
                        </div>
                    </div>
                     <Button className="mt-4 w-full">View All Members</Button>
                </CardContent>
            </Card>
            <Card className="lg:col-span-1">
                <CardHeader>
                    <CardTitle>Support Tickets</CardTitle>
                    <CardDescription>Queries from your members.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {supportTickets.map(ticket => (
                        <div key={ticket.id} className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <p className="font-medium">{ticket.title} <span className="text-muted-foreground font-normal">by {ticket.student}</span></p>
                                <p className="text-sm text-muted-foreground">Submitted {formatDistanceToNow(ticket.submitted, { addSuffix: true })}</p>
                            </div>
                            <Button variant="outline" size="sm">View</Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
