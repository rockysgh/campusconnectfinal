'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, ShieldCheck, LifeBuoy, Megaphone, Activity, Check, X, ArrowRight, UserPlus, Calendar, Briefcase, BarChart3, University } from "lucide-react";
import Link from "next/link";
import { type User, type Ticket, type Announcement, type Event, type Placement } from "@/lib/placeholder-data";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { ClientOnly } from "@/components/ClientOnly";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, doc, updateDoc, where, query, limit, orderBy, collectionGroup } from "firebase/firestore";

export default function AdminDashboard() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user: authUser } = useUser();
  const universityId = 'university-1';

  const allUsersQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collection(firestore, 'users'));
  }, [firestore, authUser]);
  const { data: allUsers } = useCollection<User>(allUsersQuery);

  const pendingUsersQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collection(firestore, 'users'), where('status', '==', 'Pending'), limit(5));
  }, [firestore, authUser]);
  const { data: pendingUsers } = useCollection<User>(pendingUsersQuery);
  
  const openTicketsQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collection(firestore, `universities/${universityId}/tickets`), where('status', '==', 'Open'), limit(5));
  }, [firestore, universityId, authUser]);
  const { data: openTickets } = useCollection<Ticket>(openTicketsQuery);

  // Dynamic Snapshot Data
  const latestAnnouncementQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collection(firestore, `universities/${universityId}/announcements`), orderBy('date', 'desc'), limit(1));
  }, [firestore, universityId, authUser]);
  const { data: latestAnnouncements } = useCollection<Announcement>(latestAnnouncementQuery);

  const latestEventQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collectionGroup(firestore, 'events'), orderBy('createdAt', 'desc'), limit(1));
  }, [firestore, authUser]);
  const { data: latestEvents } = useCollection<Event>(latestEventQuery);

  const latestJobQuery = useMemoFirebase(() => {
    if (!authUser) return null;
    return query(collection(firestore, `universities/${universityId}/placements`), orderBy('postedDate', 'desc'), limit(1));
  }, [firestore, universityId, authUser]);
  const { data: latestJobs } = useCollection<Placement>(latestJobQuery);

  const handleApproval = async (userId: string, userName: string, isApproved: boolean) => {
    if (!authUser) return;
    const userDocRef = doc(firestore, 'users', userId);
    try {
      await updateDoc(userDocRef, { status: isApproved ? 'Active' : 'Denied' });
      toast({ title: isApproved ? "User Approved" : "User Denied", description: `${userName} status updated.` });
    } catch (error: any) {
       toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1 space-y-6 p-4 md:p-8 pt-6 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">University-wide system management and monitoring.</p>
          </div>
          <Button size="lg" asChild>
            <Link href="/admin-dashboard/users">
              <UserPlus className="mr-2 h-5 w-5" />
              Manage Roles
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allUsers?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Registered accounts</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingUsers?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Awaiting review</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Open Support</CardTitle>
              <LifeBuoy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{openTickets?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Tickets needing attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">System Status</CardTitle>
              <Activity className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">Active</div>
              <p className="text-xs text-muted-foreground">All systems normal</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle>Management Tools</CardTitle>
                <CardDescription>Access localized management modules.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link href="/admin-dashboard/users" className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center hover:bg-accent transition-colors">
                    <Users className="h-8 w-8 text-primary" />
                    <span className="font-medium text-sm">User Management</span>
                </Link>
                <Link href="/admin-dashboard/announcements" className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center hover:bg-accent transition-colors">
                    <Megaphone className="h-8 w-8 text-primary" />
                    <span className="font-medium text-sm">Announcements</span>
                </Link>
                <Link href="/admin-dashboard/univdetails" className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center hover:bg-accent transition-colors">
                    <University className="h-8 w-8 text-primary" />
                    <span className="font-medium text-sm">University Details</span>
                </Link>
                <Link href="/admin-dashboard/analytics" className="flex flex-col items-center gap-2 rounded-lg border p-4 text-center hover:bg-accent transition-colors">
                    <BarChart3 className="h-8 w-8 text-primary" />
                    <span className="font-medium text-sm">Analytics</span>
                </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Approval Queue</CardTitle>
                <CardDescription>Review signup requests.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingUsers?.map(user => (
                <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{user.name}</p>
                    <p className="text-[10px] text-muted-foreground">{user.role}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline" className="h-8 w-8 text-green-500" onClick={() => handleApproval(user.id, user.name, true)}><Check className="h-4 w-4"/></Button>
                    <Button size="icon" variant="outline" className="h-8 w-8 text-destructive" onClick={() => handleApproval(user.id, user.name, false)}><X className="h-4 w-4"/></Button>
                  </div>
                </div>
              ))}
              {!pendingUsers?.length && <p className="text-center py-4 text-xs text-muted-foreground italic">Queue is clear.</p>}
            </CardContent>
          </Card>

          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle>System Activity Snapshot</CardTitle>
              <CardDescription>Recent actions across the platform.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {latestAnnouncements?.[0] && (
                  <div className="flex items-center gap-4 text-sm">
                    <Megaphone className="h-4 w-4 text-blue-500" />
                    <p className="flex-1">
                      <span className="font-medium">Announcement Broadcasted</span>: "{latestAnnouncements[0].title}"
                    </p>
                    <ClientOnly>
                       <span className="text-xs text-muted-foreground">{latestAnnouncements[0].date ? formatDistanceToNow(latestAnnouncements[0].date.toDate(), { addSuffix: true }) : ''}</span>
                    </ClientOnly>
                  </div>
                )}
                {latestEvents?.[0] && (
                  <div className="flex items-center gap-4 text-sm">
                    <Calendar className="h-4 w-4 text-green-500" />
                    <p className="flex-1">
                      <span className="font-medium">New Event Created</span>: "{latestEvents[0].title}" by {latestEvents[0].society}
                    </p>
                    <ClientOnly>
                       <span className="text-xs text-muted-foreground">{latestEvents[0].createdAt ? formatDistanceToNow(latestEvents[0].createdAt.toDate(), { addSuffix: true }) : ''}</span>
                    </ClientOnly>
                  </div>
                )}
                {latestJobs?.[0] && (
                  <div className="flex items-center gap-4 text-sm">
                    <Briefcase className="h-4 w-4 text-orange-500" />
                    <p className="flex-1">
                      <span className="font-medium">Job Posting Live</span>: "{latestJobs[0].title}" at {latestJobs[0].company}
                    </p>
                    <ClientOnly>
                       <span className="text-xs text-muted-foreground">{latestJobs[0].postedDate ? formatDistanceToNow(latestJobs[0].postedDate.toDate(), { addSuffix: true }) : ''}</span>
                    </ClientOnly>
                  </div>
                )}
                {!latestAnnouncements?.length && !latestEvents?.length && !latestJobs?.length && (
                   <p className="text-center py-4 text-xs text-muted-foreground">No recent platform activity recorded.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
