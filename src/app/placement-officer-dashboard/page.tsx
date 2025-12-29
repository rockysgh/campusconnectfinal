
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Building2, Users, BarChart3, PlusCircle } from "lucide-react";
import Link from "next/link";
import { type Placement } from "@/lib/placeholder-data";
import { formatDistanceToNow } from "date-fns";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { ClientOnly } from "@/components/ClientOnly";

export default function PlacementDashboard() {
  const firestore = useFirestore();
  const universityId = 'university-1'; // Hardcoded for now

  const placementsQuery = useMemoFirebase(() => query(collection(firestore, `universities/${universityId}/placements`), orderBy("postedDate", "desc")), [firestore, universityId]);
  const { data: jobs, isLoading } = useCollection<Placement>(placementsQuery);
  
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold">Placement Dashboard</h1>
            <p className="text-muted-foreground">Manage company relations and student placements.</p>
          </div>
          <Button size="lg" asChild>
            <Link href="#">
              <PlusCircle className="mr-2 h-5 w-5" />
              Add New Job
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Job Postings</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? '...' : jobs?.length}</div>
              <p className="text-xs text-muted-foreground">+5 this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">452</div>
              <p className="text-xs text-muted-foreground">+120 since yesterday</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Companies</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45</div>
              <p className="text-xs text-muted-foreground">2 new partnerships</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Placement Rate</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">For the last batch</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-1">
            <Card>
                <CardHeader>
                    <CardTitle>Recent Job Postings</CardTitle>
                    <CardDescription>Overview of the latest opportunities.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {isLoading && <p>Loading jobs...</p>}
                        {jobs?.map(job => (
                            <div key={job.id} className="flex flex-wrap items-center justify-between p-3 rounded-lg border">
                                <div>
                                    <p className="font-medium">{job.title} - <span className="text-primary">{job.company}</span></p>
                                    <ClientOnly>
                                      <p className="text-sm text-muted-foreground">{job.location} • Posted {job.postedDate ? formatDistanceToNow(job.postedDate.toDate(), { addSuffix: true }) : '...'}</p>
                                    </ClientOnly>
                                </div>
                                <div className="flex items-center gap-2">
                                    <p className="text-sm font-semibold">25 Applications</p>
                                    <Button variant="outline" size="sm">View Applicants</Button>
                                    <Button variant="destructive" size="sm">Close</Button>
                                </div>
                            </div>
                        ))}
                         {!isLoading && !jobs?.length && <p className="text-center py-4 text-muted-foreground">No job postings found.</p>}
                    </div>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
