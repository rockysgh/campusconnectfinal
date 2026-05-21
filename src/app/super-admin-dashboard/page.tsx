
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, University, BarChart3, Settings, ShieldCheck, Check, X, LifeBuoy, Megaphone, Siren } from "lucide-react";
import Link from "next/link";
import { type User, type Ticket } from "@/lib/placeholder-data";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { ClientOnly } from "@/components/ClientOnly";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc, updateDoc, where, query, addDoc, serverTimestamp } from "firebase/firestore";
import { Textarea } from "@/components/ui/textarea";

export default function SuperAdminDashboard() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user: authUser } = useUser();
  const universityId = 'university-1'; // Hardcoded for now

  const activeUsersQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collection(firestore, 'users'), where('status', '==', 'Active'));
  }, [firestore, authUser]);
  const { data: activeUsers } = useCollection<User>(activeUsersQuery);

  const pendingUsersQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collection(firestore, 'users'), where('status', '==', 'Pending'));
  }, [firestore, authUser]);
  const { data: pendingUsers } = useCollection<User>(pendingUsersQuery);
  
  const openTicketsQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collection(firestore, `universities/${universityId}/tickets`), where('status', '==', 'Open'));
  }, [firestore, universityId, authUser]);
  const { data: openTickets } = useCollection<Ticket>(openTicketsQuery);

  const recentTicketsQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collection(firestore, `universities/${universityId}/tickets`));
  }, [firestore, universityId, authUser]);
  const { data: recentTickets } = useCollection<Ticket>(recentTicketsQuery);

  const [alertContent, setAlertContent] = useState('');

  const handleApproval = async (userId: string, userName: string, isApproved: boolean) => {
    if (!authUser) return;
    const userDocRef = doc(firestore, 'users', userId);
    try {
      await updateDoc(userDocRef, { status: isApproved ? 'Active' : 'Denied' });
      if (isApproved) {
        toast({ title: "User Approved", description: `${userName} has been granted access.` });
      } else {
        toast({ title: "User Denied", description: `${userName}'s access has been denied.`, variant: "destructive" });
      }
    } catch (error: any) {
       toast({ title: "Error", description: `Could not update user: ${error.message}`, variant: "destructive" });
    }
  }

  const handleSendAlert = async () => {
    if (!authUser) return;
    if (!alertContent.trim()) {
        toast({ title: "Alert is empty", description: "Please write a message for the alert.", variant: "destructive"});
        return;
    }
     const newAnnouncementData = {
        title: "EMERGENCY ALERT",
        content: alertContent,
        category: "Urgent",
        date: serverTimestamp(),
    };
    try {
        await addDoc(collection(firestore, `universities/${universityId}/announcements`), newAnnouncementData);
        toast({ title: "Emergency Alert Sent", description: "The alert has been broadcast to all users." });
        setAlertContent('');
    } catch (error: any) {
        toast({ title: "Error", description: error.message, variant: 'destructive' });
    }
  }


  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div>
          <h1 className="text-3xl font-headline font-bold">Super Admin Dashboard</h1>
          <p className="text-muted-foreground">System-wide management and overview.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeUsers?.length || 0}</div>
              <p className="text-xs text-muted-foreground">active accounts</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Open Support Tickets</CardTitle>
              <LifeBuoy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{openTickets?.length || 0}</div>
               <Link href="/super-admin-dashboard/support" className="text-xs text-muted-foreground underline">
                Require attention
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingUsers?.length || 0}</div>
              <p className="text-xs text-muted-foreground">New signup requests</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Status</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">Operational</div>
              <p className="text-xs text-muted-foreground">All systems normal</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                  <CardTitle>Management Tools</CardTitle>
                  <CardDescription>Access various parts of the system to manage content and users.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Link href="/super-admin-dashboard/users" className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center hover:bg-accent hover:text-accent-foreground transition-colors">
                      <Users className="h-8 w-8" />
                      <span className="font-medium">User Management</span>
                  </Link>
                  <Link href="/super-admin-dashboard/announcements" className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center hover:bg-accent hover:text-accent-foreground transition-colors">
                      <Megaphone className="h-8 w-8" />
                      <span className="font-medium">Announcements</span>
                  </Link>
                  <Link href="/super-admin-dashboard/univdetails" className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center hover:bg-accent hover:text-accent-foreground transition-colors">
                      <University className="h-8 w-8" />
                      <span className="font-medium">University Details</span>
                  </Link>
                  <Link href="/super-admin-dashboard/analytics" className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center hover:bg-accent hover:text-accent-foreground transition-colors">
                      <BarChart3 className="h-8 w-8" />
                      <span className="font-medium">Analytics</span>
                  </Link>
              </CardContent>
            </Card>
          <Card>
            <CardHeader>
                <CardTitle>Pending Requests</CardTitle>
                <CardDescription>Review and approve new user signups.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {pendingUsers && pendingUsers.length > 0 ? pendingUsers.map(user => (
                    <div key={user.id} className="flex flex-wrap items-center justify-between p-3 rounded-lg border">
                        <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-2">{user.email} <Badge variant="outline">{user.role}</Badge></div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8 border-green-500 text-green-500 hover:bg-green-500 hover:text-white" onClick={() => handleApproval(user.id, user.name, true)}>
                                <Check className="h-4 w-4" />
                            </Button>
                             <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => handleApproval(user.id, user.name, false)}>
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                )) : <p className="text-sm text-muted-foreground text-center py-4">No pending requests.</p>}
            </CardContent>
          </Card>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
              <CardHeader>
                  <CardTitle>Recent Support Tickets</CardTitle>
                  <CardDescription>Address student queries and issues.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                  {recentTickets?.slice(0, 3).map(ticket => (
                      <div key={ticket.id} className="flex items-center justify-between p-3 rounded-lg border">
                          <div>
                              <div className="font-medium">{ticket.title} <span className="text-muted-foreground font-normal">by {ticket.studentName}</span></div>
                              <ClientOnly>
                                <p className="text-sm text-muted-foreground">{ticket.category} • Submitted {ticket.submitted ? formatDistanceToNow(ticket.submitted.toDate(), { addSuffix: true }) : '...'}</p>
                              </ClientOnly>
                          </div>
                          <div className="flex items-center gap-2">
                              <Badge variant={ticket.status === 'Open' ? 'default' : ticket.status === 'In Progress' ? 'secondary' : 'outline'}>
                                  {ticket.status}
                              </Badge>
                              <Button variant="outline" size="sm" asChild>
                                  <Link href={`/super-admin-dashboard/support?ticketId=${ticket.id}`}>View Details</Link>
                              </Button>
                          </div>
                      </div>
                  ))}
                  {recentTickets && recentTickets.length > 3 && (
                      <Link href="/super-admin-dashboard/support" className="text-sm font-medium text-primary hover:underline">
                          View all tickets
                      </Link>
                  )}
                  {!recentTickets?.length && <p className="text-center py-4 text-muted-foreground">No support tickets found.</p>}
              </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Siren className="text-destructive"/> System Status & Alerts</CardTitle>
                <CardDescription>Broadcast emergency alerts or system maintenance notices.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Textarea 
                        placeholder="Type your emergency alert message here..." 
                        value={alertContent}
                        onChange={(e) => setAlertContent(e.target.value)}
                        className="min-h-[100px]"
                    />
                </div>
                <Button variant="destructive" className="w-full" onClick={handleSendAlert}>Send Emergency Alert</Button>
            </CardContent>
          </Card>
        </div>

      </main>
    </div>
  );
}
