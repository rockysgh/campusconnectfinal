
'use client';
import { AppHeader } from "@/components/layout/header";
import { 
    Table, 
    TableHeader, 
    TableBody, 
    TableRow, 
    TableHead, 
    TableCell 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Briefcase, PlusCircle } from "lucide-react";
import { type Placement, type User as UserProfile } from "@/lib/placeholder-data";
import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";
import { ClientOnly } from "@/components/ClientOnly";
import { useCollection, useFirestore, useMemoFirebase, useUser, useDoc } from "@/firebase";
import { collection, query, orderBy, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from "@/hooks/use-toast";

export default function PlacementsPage() {
    const { toast } = useToast();
    const firestore = useFirestore();
    const { user } = useUser();
    const universityId = 'university-1'; 

    const userProfileRef = useMemoFirebase(() => user ? doc(firestore, 'users', user.uid) : null, [firestore, user]);
    const { data: profile } = useDoc<UserProfile>(userProfileRef);
    
    const placementsQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, `universities/${universityId}/placements`), orderBy("postedDate", "desc"));
    }, [firestore, universityId, user]);
    const { data: jobs, isLoading } = useCollection<Placement>(placementsQuery);
    
    const canManage = profile?.role === 'Placement Officer' || profile?.role === 'Admin';

    const handleApply = async (jobId: string, jobTitle: string) => {
        if (!user) {
            toast({ title: "Login Required", description: "Please sign in to apply for jobs.", variant: "destructive" });
            return;
        }

        try {
            const applicationRef = doc(firestore, `universities/${universityId}/placements/${jobId}/applications`, user.uid);
            await setDoc(applicationRef, {
                userId: user.uid,
                userName: user.displayName || profile?.name || "Student",
                userEmail: user.email,
                placementId: jobId,
                appliedDate: serverTimestamp(),
                status: "Applied"
            });
            toast({ title: "Application Sent", description: `You have successfully applied for ${jobTitle}.` });
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-headline font-bold">Placement Hub</h1>
                <p className="text-muted-foreground">Find the latest job and internship opportunities.</p>
            </div>
             {canManage && (
                <Button size="lg" asChild>
                    <Link href="/placement-officer-dashboard">
                        <PlusCircle className="mr-2 h-5 w-5" />
                        Manage Postings
                    </Link>
                </Button>
            )}
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Job & Internship Openings</CardTitle>
                <CardDescription>Browse opportunities from our partner companies.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Role</TableHead>
                            <TableHead>Company</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Posted</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading && <TableRow><TableCell colSpan={6} className="text-center">Loading opportunities...</TableCell></TableRow>}
                        {jobs?.map(job => (
                            <TableRow key={job.id}>
                                <TableCell className="font-medium">{job.title}</TableCell>
                                <TableCell className="flex items-center gap-2">
                                    <Building2 className="h-4 w-4 text-muted-foreground"/>{job.company}
                                </TableCell>
                                <TableCell><Badge variant="outline">{job.location}</Badge></TableCell>
                                <TableCell><Badge variant="secondary">{job.type}</Badge></TableCell>
                                <TableCell>
                                    <ClientOnly>
                                        {job.postedDate ? formatDistanceToNow(job.postedDate.toDate(), { addSuffix: true }) : ''}
                                    </ClientOnly>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button size="sm" onClick={() => handleApply(job.id!, job.title)}>
                                        <Briefcase className="mr-2 h-4 w-4"/>
                                        Apply Now
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {!isLoading && !jobs?.length && (
                             <TableRow>
                                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                                    No job opportunities posted yet. Check back soon!
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
