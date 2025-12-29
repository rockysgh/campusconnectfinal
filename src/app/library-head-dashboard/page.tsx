
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, BookUser, BookX, PlusCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { type Resource } from "@/lib/placeholder-data";
import { collection, query } from "firebase/firestore";

export default function LibraryHeadDashboard() {
  const firestore = useFirestore();
  const universityId = 'university-1'; // Hardcoded for now
  
  const resourcesQuery = useMemoFirebase(() => query(collection(firestore, `universities/${universityId}/resources`)), [firestore, universityId]);
  const { data: resources, isLoading } = useCollection<Resource>(resourcesQuery);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-headline font-bold">Library Dashboard</h1>
                <p className="text-muted-foreground">Manage library resources and operations.</p>
            </div>
             <Button size="lg">
                <PlusCircle className="mr-2 h-5 w-5" />
                Add New Book
            </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Books</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? '...' : resources?.length}</div>
              <p className="text-xs text-muted-foreground">+2 new this month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Books Issued</CardTitle>
              <BookUser className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,204</div>
              <p className="text-xs text-muted-foreground">Currently borrowed</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overdue Books</CardTitle>
              <BookX className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">35</div>
              <p className="text-xs text-muted-foreground">Notifications sent</p>
            </CardContent>
          </Card>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>Catalog Management</CardTitle>
                <CardDescription>Search for books to view, edit, or remove from the catalog.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex w-full max-w-lg items-center space-x-2 mx-auto">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by title, author, or ISBN..." className="pl-9" />
                    </div>
                    <Button type="submit">Search</Button>
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
