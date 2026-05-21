
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Building2, Users, PlusCircle, ArrowRight, UserCheck, Megaphone } from "lucide-react";
import Link from "next/link";
import { type Placement } from "@/lib/placeholder-data";
import { formatDistanceToNow } from "date-fns";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit, collectionGroup } from "firebase/firestore";
import { ClientOnly } from "@/components/ClientOnly";
import { Badge } from "@/components/ui/badge";
import { useMemo } from 'react';

export default function PlacementDashboard() {
  const firestore = useFirestore();
  const universityId = 'university-1';

  const placementsQuery = useMemoFirebase(() => 
    query(collection(firestore, `universities/${universityId}/placements`), orderBy("postedDate", "desc"), limit(10)),
    [firestore, universityId]
  );
  const { data: jobs, isLoading } = useCollection<Placement>(placementsQuery);

  // Real data: Fetch all applications
  const allApplicationsQuery = useMemoFirebase(() => 
    query(collectionGroup(firestore, 'applications')),
    [firestore]
  );
  const { data: allApplications } = useCollection(allApplicationsQuery);

  // Dynamic Company Count
  const partnerCompaniesCount = useMemo(() => {
      if (!jobs) return 0;
      const companies = new Set(jobs.map(j => j.company));
      return companies.size;
  }, [jobs]);

  // Dynamic Placement Rate (Simulated for Demo: Offered vs Total Apps)
  const placementRate = useMemo(() => {
      if (!allApplications || allApplications.length === 0) return 0;
      const offered = allApplications.filter((a: any) => a.status === 'Offered').length;
      // If none offered yet, return a target-based mock or 0
      return offered > 0 ? Math.round((offered / allApplications.length) * 100) : 0;
  }, [allApplications]);
  
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1 space-y-6 p-4 md:p-8 pt-6 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold">Placement Hub</h1>
            <p className="text-muted-foreground">Manage corporate relations and track student applications.</p>
          </div>
          <Button size="lg" asChild>
            <Link href="/placements">
              <PlusCircle className="mr-2 h-5 w-5" />
              Post New Opportunity
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{jobs?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Current postings</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Applicants</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allApplications?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Across all roles</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Partner Companies</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{partnerCompaniesCount}</div>
              <p className="text-xs text-muted-foreground">In active collaboration</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Placement Rate</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{placementRate}%</div>
              <p className="text-xs text-muted-foreground">{placementRate > 0 ? "Actual offers" : "No offers made yet"}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Postings</CardTitle>
                <CardDescription>Status of jobs created by you.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild><Link href="/placements">View All <ArrowRight className="h-3 w-3 ml-1"/></Link></Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {jobs?.map(job => (
                <div key={job.id} className="flex flex-wrap items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-md">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{job.title}</p>
                      <p className="text-[10px] text-muted-foreground">{job.company} • {job.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs font-bold">
                        {allApplications?.filter((a: any) => a.placementId === job.id).length || 0} Applicants
                      </p>
                      <ClientOnly>
                        <p className="text-[10px] text-muted-foreground">{job.postedDate ? formatDistanceToNow(job.postedDate.toDate(), { addSuffix: true }) : ''}</p>
                      </ClientOnly>
                    </div>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                </div>
              ))}
              {!jobs?.length && <p className="text-center py-10 text-xs text-muted-foreground">No jobs posted yet.</p>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Placement Notices</CardTitle>
              <CardDescription>System-wide career updates.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-muted rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <Megaphone className="h-4 w-4 text-primary" />
                  <p className="text-xs font-bold uppercase">Important</p>
                </div>
                <p className="text-xs">Update your postings regularly to keep students informed of deadlines.</p>
                <Button variant="link" size="sm" className="h-auto p-0 text-[10px]" asChild><Link href="/placements">Manage Opportunities</Link></Button>
              </div>
              <div className="p-3 bg-muted rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-green-500" />
                  <p className="text-xs font-bold uppercase">Goal</p>
                </div>
                <p className="text-xs">Aim for a 100% placement rate for the current academic session.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
