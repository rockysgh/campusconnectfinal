
'use client';
import { AppHeader } from "@/components/layout/header";
import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle, 
    DialogTrigger,
    DialogDescription
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { type Announcement } from "@/lib/placeholder-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { ClientOnly } from "@/components/ClientOnly";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import Link from 'next/link';

export default function AnnouncementsPage() {
    const firestore = useFirestore();
    const universityId = 'university-1'; // Hardcoding university ID for now
    const announcementsQuery = useMemoFirebase(() => query(collection(firestore, `universities/${universityId}/announcements`), orderBy('date', 'desc')), [firestore, universityId]);
    const { data: announcements, isLoading } = useCollection<Announcement>(announcementsQuery);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center gap-4">
             <Button variant="outline" size="icon" className="h-8 w-8" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Dashboard</span>
              </Link>
            </Button>
            <h1 className="text-xl md:text-2xl font-semibold">Announcements</h1>
        </div>
        
        {isLoading && <p className="text-center py-16">Loading announcements...</p>}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {announcements?.map(ann => (
                <Dialog key={ann.id}>
                    <DialogTrigger asChild>
                        <Card className="cursor-pointer hover:shadow-md transition-shadow">
                            <CardHeader>
                                <CardTitle className="line-clamp-2">{ann.title}</CardTitle>
                                <ClientOnly>
                                    <CardDescription>{ann.date ? format(ann.date.toDate(), "PPP") : 'Date not set'}</CardDescription>
                                </ClientOnly>
                            </CardHeader>
                            <CardContent>
                                <p className="line-clamp-3 text-sm text-muted-foreground">{ann.content}</p>
                                <Badge variant={ann.category === 'Urgent' ? 'destructive' : 'secondary'} className="mt-4">{ann.category}</Badge>
                            </CardContent>
                        </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle className="text-2xl">{ann.title}</DialogTitle>
                            <DialogDescription>
                                <Badge variant={ann.category === 'Urgent' ? 'destructive' : 'secondary'}>{ann.category}</Badge>
                                <ClientOnly>
                                    <span className="ml-2 text-sm text-muted-foreground">{ann.date ? format(ann.date.toDate(), "PPP") : ''}</span>
                                </ClientOnly>
                            </DialogDescription>
                        </DialogHeader>
                        <div className="py-4 text-foreground whitespace-pre-wrap">
                            <p>{ann.content}</p>
                        </div>
                    </DialogContent>
                </Dialog>
            ))}
        </div>
         {!isLoading && announcements?.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
                <p className="text-lg">No announcements found.</p>
                <p>Check back later for updates.</p>
            </div>
        )}
      </main>
    </div>
  );
}
