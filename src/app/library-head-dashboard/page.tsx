
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, BookUser, BookX, PlusCircle, History, ListFilter, FileText } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { type Resource } from "@/lib/placeholder-data";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ClientOnly } from "@/components/ClientOnly";
import Link from "next/link";

export default function LibraryHeadDashboard() {
  const firestore = useFirestore();
  const universityId = 'university-1';
  
  const resourcesQuery = useMemoFirebase(() => 
    query(collection(firestore, `universities/${universityId}/resources`), orderBy("uploadDate", "desc"), limit(5)), 
    [firestore, universityId]
  );
  const { data: resources, isLoading } = useCollection<Resource>(resourcesQuery);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex-1 space-y-6 p-4 md:p-8 pt-6 overflow-auto">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-headline font-bold">Library Console</h1>
                <p className="text-muted-foreground">Catalog management and resource archival oversight.</p>
            </div>
             <Button size="lg" asChild>
                <Link href="/resources">
                  <PlusCircle className="mr-2 h-5 w-5" />
                  Add to Catalog
                </Link>
            </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Materials</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{resources?.length || 0}</div>
              <p className="text-xs text-muted-foreground">In digital collection</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Recent Adds</CardTitle>
              <History className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+12</div>
              <p className="text-xs text-muted-foreground">Past 30 days</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Categories</CardTitle>
              <ListFilter className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">9</div>
              <p className="text-xs text-muted-foreground">Major document types</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Archived</CardTitle>
              <BookX className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground">Expired materials</p>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recently Added Materials</CardTitle>
                <CardDescription>Latest uploads to the Resource Center.</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild><Link href="/resources">View Catalog</Link></Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading ? <p className="text-center py-4">Loading...</p> : resources?.map(res => (
                <div key={res.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium text-sm">{res.title}</p>
                      <p className="text-[10px] text-muted-foreground">{res.category} • Uploaded by {res.uploadedBy}</p>
                    </div>
                  </div>
                  <ClientOnly>
                    <Badge variant="outline" className="text-[10px]">{res.uploadDate ? format(res.uploadDate.toDate(), "PPP") : ''}</Badge>
                  </ClientOnly>
                </div>
              ))}
              {!resources?.length && <p className="text-center py-10 text-xs text-muted-foreground italic">Catalog is currently empty.</p>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resource Categories</CardTitle>
              <CardDescription>Collection health metrics.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span>Study Materials</span>
                <span className="font-bold">65%</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: '65%' }} />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Official Documents</span>
                <span className="font-bold">35%</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-orange-500" style={{ width: '35%' }} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upload History Snapshot</CardTitle>
              <CardDescription>Recent staff contributions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">L</div>
                <div>
                  <p className="text-xs"><span className="font-bold">Library Head</span> uploaded <span className="font-medium">Fee Structure 2025.pdf</span></p>
                  <p className="text-[10px] text-muted-foreground">Today, 10:45 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">F</div>
                <div>
                  <p className="text-xs"><span className="font-bold">Faculty Member</span> uploaded <span className="font-medium">CS301 Lecture 4.pptx</span></p>
                  <p className="text-[10px] text-muted-foreground">Yesterday, 3:20 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
