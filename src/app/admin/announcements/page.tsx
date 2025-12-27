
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
import { PlusCircle, Edit, Trash2, ArrowLeft } from "lucide-react";
import { announcements as initialAnnouncements, Announcement } from "@/lib/placeholder-data";
import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { ClientOnly } from "@/components/ClientOnly";

const categories: Announcement['category'][] = ["Academic", "Placements", "General", "Urgent"];

export default function AnnouncementManagementPage() {
    const { toast } = useToast();
    const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
    const [isNewAnnouncementDialogOpen, setIsNewAnnouncementDialogOpen] = useState(false);
    const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
    const [announcementToDelete, setAnnouncementToDelete] = useState<Announcement | null>(null);

    const handleAddAnnouncement = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const newAnnouncement: Announcement = {
            id: `ann-${Date.now()}`,
            title: (form.elements.namedItem('title') as HTMLInputElement).value,
            content: (form.elements.namedItem('content') as HTMLTextAreaElement).value,
            category: (document.querySelector('[name="category"]') as HTMLInputElement).value as Announcement['category'],
            date: new Date().toISOString(),
        };
        
        const updatedAnnouncements = [newAnnouncement, ...announcements];
        setAnnouncements(updatedAnnouncements);
        // This part is tricky without a proper backend. We'll just update the local version.
        initialAnnouncements.unshift(newAnnouncement);


        toast({ title: "Announcement Posted", description: `"${newAnnouncement.title}" has been published.` });
        setIsNewAnnouncementDialogOpen(false);
        form.reset();
    };

    const handleUpdateAnnouncement = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingAnnouncement) return;
        
        const form = e.currentTarget;
        const updatedAnnouncement: Announcement = {
            ...editingAnnouncement,
            title: (form.elements.namedItem('title') as HTMLInputElement).value,
            content: (form.elements.namedItem('content') as HTMLTextAreaElement).value,
            category: (document.querySelector('[name="edit-category"]') as HTMLInputElement).value as Announcement['category'],
        };
        
        const updatedAnnouncements = announcements.map(a => a.id === updatedAnnouncement.id ? updatedAnnouncement : a);
        setAnnouncements(updatedAnnouncements);

        const announcementIndex = initialAnnouncements.findIndex(a => a.id === updatedAnnouncement.id);
        if (announcementIndex !== -1) {
            initialAnnouncements[announcementIndex] = updatedAnnouncement;
        }

        toast({ title: "Announcement Updated", description: `"${updatedAnnouncement.title}" has been updated.` });
        setEditingAnnouncement(null);
    }
    
    const handleDeleteAnnouncement = () => {
        if (!announcementToDelete) return;
        
        setAnnouncements(announcements.filter(a => a.id !== announcementToDelete.id));
        
        const announcementIndex = initialAnnouncements.findIndex(u => u.id === announcementToDelete.id);
        if (announcementIndex !== -1) {
            initialAnnouncements.splice(announcementIndex, 1);
        }

        toast({ title: "Announcement Deleted", description: `"${announcementToDelete.title}" has been removed.`, variant: "destructive" });
        setAnnouncementToDelete(null);
    }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center gap-4">
             <Button variant="outline" size="icon" className="h-8 w-8" asChild>
              <Link href="/admin-dashboard">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Dashboard</span>
              </Link>
            </Button>
            <h1 className="text-xl md:text-2xl font-semibold">Announcement Management</h1>
        </div>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Manage Announcements</CardTitle>
                    <CardDescription>Create, edit, or delete campus-wide announcements.</CardDescription>
                </div>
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
            </CardHeader>
            <CardContent>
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
                        {announcements.map(announcement => (
                            <TableRow key={announcement.id}>
                                <TableCell className="font-medium">{announcement.title}</TableCell>
                                <TableCell>
                                    <Badge variant={announcement.category === 'Urgent' ? 'destructive' : 'secondary'}>{announcement.category}</Badge>
                                </TableCell>
                                <TableCell>
                                    <ClientOnly>
                                        {format(new Date(announcement.date), "PPP")}
                                    </ClientOnly>
                                </TableCell>
                                <TableCell className="text-right">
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
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
