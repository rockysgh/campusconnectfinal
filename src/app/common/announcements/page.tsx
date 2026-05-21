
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Edit, Trash2, ArrowLeft, ShieldAlert } from "lucide-react";
import { type Announcement, type User as UserProfile } from "@/lib/placeholder-data";
import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { ClientOnly } from "@/components/ClientOnly";
import { useCollection, useFirestore, useMemoFirebase, useUser, useDoc } from "@/firebase";
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';


const categories: Announcement['category'][] = ["Academic", "Placements", "General", "Urgent"];

export default function AnnouncementsPage() {
    const { toast } = useToast();
    const firestore = useFirestore();
    const { user } = useUser();
    const universityId = 'university-1';

    const userProfileRef = useMemoFirebase(() => user ? doc(firestore, 'users', user.uid) : null, [firestore, user]);
    const { data: profile } = useDoc<UserProfile>(userProfileRef);

    const announcementsQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, `universities/${universityId}/announcements`), orderBy("date", "desc"));
    }, [firestore, universityId, user]);
    
    const { data: announcements, isLoading } = useCollection<Announcement>(announcementsQuery);

    const [isNewAnnouncementDialogOpen, setIsNewAnnouncementDialogOpen] = useState(false);
    const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
    const [announcementToDelete, setAnnouncementToDelete] = useState<Announcement | null>(null);

    const userRole = profile?.role;
    const canManage = userRole === 'Admin' || userRole === 'SuperAdmin' || userRole === 'Faculty';

    const handleAddAnnouncement = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const newAnnouncementData = {
            title: (form.elements.namedItem('title') as HTMLInputElement).value,
            content: (form.elements.namedItem('content') as HTMLTextAreaElement).value,
            category: (document.querySelector('[name="category"]') as HTMLInputElement).value as Announcement['category'],
            date: serverTimestamp(),
        };
        
        try {
            await addDoc(collection(firestore, `universities/${universityId}/announcements`), newAnnouncementData);
            toast({ title: "Announcement Posted", description: `"${newAnnouncementData.title}" has been published.` });
            setIsNewAnnouncementDialogOpen(false);
            form.reset();
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: 'destructive' });
        }
    };

    const handleUpdateAnnouncement = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingAnnouncement || !editingAnnouncement.id) return;
        
        const form = e.currentTarget;
        const updatedData = {
            title: (form.elements.namedItem('title') as HTMLInputElement).value,
            content: (form.elements.namedItem('content') as HTMLTextAreaElement).value,
            category: (document.querySelector('[name="edit-category"]') as HTMLInputElement).value as Announcement['category'],
        };
        
        try {
            const annDocRef = doc(firestore, `universities/${universityId}/announcements`, editingAnnouncement.id);
            await updateDoc(annDocRef, updatedData);
            toast({ title: "Announcement Updated", description: `"${updatedData.title}" has been updated.` });
            setEditingAnnouncement(null);
        } catch (error: any) {
             toast({ title: "Error", description: error.message, variant: 'destructive' });
        }
    }
    
    const handleDeleteAnnouncement = async () => {
        if (!announcementToDelete || !announcementToDelete.id) return;
        
        try {
            await deleteDoc(doc(firestore, `universities/${universityId}/announcements`, announcementToDelete.id));
            toast({ title: "Announcement Deleted", description: `"${announcementToDelete.title}" has been removed.`, variant: "destructive" });
            setAnnouncementToDelete(null);
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: 'destructive' });
        }
    }

    const getDashboardLink = () => {
        switch(userRole) {
            case 'Admin':
            case 'SuperAdmin':
                return '/admin-dashboard';
            case 'Faculty':
                return '/faculty-dashboard';
            default:
                return '/dashboard';
        }
    }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 overflow-auto">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" className="h-8 w-8" asChild>
                <Link href={getDashboardLink()}>
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Back to Dashboard</span>
                </Link>
                </Button>
                <h1 className="text-xl md:text-2xl font-headline font-bold">News & Announcements</h1>
            </div>
            { canManage && (
                <Dialog open={isNewAnnouncementDialogOpen} onOpenChange={setIsNewAnnouncementDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            New Announcement
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Create New Announcement</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleAddAnnouncement} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" name="title" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select name="category" required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="content">Content</Label>
                                <Textarea id="content" name="content" required />
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit">Post Announcement</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </div>

        { canManage ? (
            <Card>
                <CardHeader>
                    <CardTitle>Manage Announcements</CardTitle>
                    <CardDescription>Create, edit, or delete campus-wide announcements.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading && <p>Loading...</p>}
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {announcements?.map(announcement => (
                                <TableRow key={announcement.id}>
                                    <TableCell className="font-medium">{announcement.title}</TableCell>
                                    <TableCell>
                                        <Badge variant={announcement.category === 'Urgent' ? 'destructive' : 'secondary'}>{announcement.category}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <ClientOnly>
                                            {announcement.date ? format(announcement.date.toDate(), "PPP") : '...'}
                                        </ClientOnly>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Dialog open={!!editingAnnouncement && editingAnnouncement.id === announcement.id} onOpenChange={(isOpen) => !isOpen && setEditingAnnouncement(null)}>
                                                <DialogTrigger asChild>
                                                    <Button variant="ghost" size="icon" onClick={() => setEditingAnnouncement(announcement)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>Edit Announcement</DialogTitle>
                                                    </DialogHeader>
                                                    <form onSubmit={handleUpdateAnnouncement} className="space-y-4">
                                                        <div className="space-y-2">
                                                            <Label htmlFor="title">Title</Label>
                                                            <Input id="title" name="title" defaultValue={editingAnnouncement?.title} required />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <Label htmlFor="edit-category">Category</Label>
                                                            <Select name="edit-category" defaultValue={editingAnnouncement?.category} required>
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select a category" />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                                                </SelectContent>
                                                            </Select>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <Label htmlFor="content">Content</Label>
                                                            <Textarea id="content" name="content" defaultValue={editingAnnouncement?.content} required />
                                                        </div>
                                                        <DialogFooter>
                                                            <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                                                            <Button type="submit">Save Changes</Button>
                                                        </DialogFooter>
                                                    </form>
                                                </DialogContent>
                                            </Dialog>
                                            <Dialog open={!!announcementToDelete && announcementToDelete.id === announcement.id} onOpenChange={(isOpen) => !isOpen && setAnnouncementToDelete(null)}>
                                                <DialogTrigger asChild>
                                                    <Button variant="ghost" size="icon" onClick={() => setAnnouncementToDelete(announcement)}>
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>Are you sure?</DialogTitle>
                                                        <DialogDescription>This action cannot be undone. This will permanently delete this announcement.</DialogDescription>
                                                    </DialogHeader>
                                                    <DialogFooter>
                                                        <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                                        <Button variant="destructive" onClick={handleDeleteAnnouncement}>Delete</Button>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    {!isLoading && !announcements?.length && <p className="text-center py-4">No announcements found.</p>}
                </CardContent>
            </Card>
        ) : (
            <>
                {isLoading && <p className="text-center py-16">Loading announcements...</p>}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {announcements?.map(ann => (
                        <Dialog key={ann.id}>
                            <DialogTrigger asChild>
                                <Card className="cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden group">
                                    {ann.category === 'Urgent' && <div className="absolute top-0 right-0 p-2 bg-destructive text-destructive-foreground"><ShieldAlert className="h-4 w-4 animate-pulse"/></div>}
                                    <CardHeader>
                                        <CardTitle className="line-clamp-2 pr-6">{ann.title}</CardTitle>
                                        <ClientOnly>
                                            <CardDescription className="flex items-center gap-2">
                                                <Badge variant={ann.category === 'Urgent' ? 'destructive' : 'secondary'} className="text-[10px]">{ann.category}</Badge>
                                                {ann.date ? format(ann.date.toDate(), "PPP") : 'Date not set'}
                                            </CardDescription>
                                        </ClientOnly>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="line-clamp-3 text-sm text-muted-foreground">{ann.content}</p>
                                        <div className="mt-4 text-xs font-medium text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">Read Full Story <ArrowLeft className="h-3 w-3 rotate-180"/></div>
                                    </CardContent>
                                </Card>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                    <DialogTitle className="text-2xl font-headline">{ann.title}</DialogTitle>
                                    <DialogDescription className="flex items-center gap-2 mt-2">
                                        <Badge variant={ann.category === 'Urgent' ? 'destructive' : 'secondary'}>{ann.category}</Badge>
                                        <ClientOnly>
                                            <span className="text-sm text-muted-foreground font-medium">{ann.date ? format(ann.date.toDate(), "PPP p") : ''}</span>
                                        </ClientOnly>
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="py-6 text-foreground whitespace-pre-wrap leading-relaxed border-t mt-4">
                                    {ann.content}
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild><Button variant="outline">Close</Button></DialogClose>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    ))}
                </div>
                {!isLoading && announcements?.length === 0 && (
                    <div className="text-center py-16 text-muted-foreground">
                        <p className="text-lg">No news announcements yet.</p>
                        <p>Check back later for campus updates.</p>
                    </div>
                )}
            </>
        )}
      </main>
    </div>
  );
}
