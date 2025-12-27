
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
import { PlusCircle, Edit, Trash2, Download, Eye, FileText, BookCopy } from "lucide-react";
import { resources as initialResources, Resource } from "@/lib/placeholder-data";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import Link from "next/link";
import { ClientOnly } from "@/components/ClientOnly";

const resourceTypes: Resource['type'][] = ['Study Material', 'Official Document'];
const studyCategories: Resource['category'][] = ['Notes', 'Past Papers'];
const docCategories: Resource['category'][] = ['Syllabus', 'Academic Calendar', 'Forms', 'Fee Structure'];

export default function ResourcesPage() {
    const { toast } = useToast();
    const [resources, setResources] = useState<Resource[]>(initialResources);
    const [isNewResourceDialogOpen, setIsNewResourceDialogOpen] = useState(false);
    const [editingResource, setEditingResource] = useState<Resource | null>(null);
    const [resourceToDelete, setResourceToDelete] = useState<Resource | null>(null);

    const [userRole, setUserRole] = useState<string | null>(null);
    
    // State for the new resource form
    const [newResourceType, setNewResourceType] = useState<Resource['type'] | ''>('');


    useEffect(() => {
        const role = localStorage.getItem('userRole');
        setUserRole(role);
    }, []);

    const canManage = userRole === 'Faculty' || userRole === 'Library Head' || userRole === 'Admin';

    const handleAddResource = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const newResource: Resource = {
            id: `res-${Date.now()}`,
            title: (form.elements.namedItem('title') as HTMLInputElement).value,
            type: (document.querySelector('[name="type"]') as HTMLInputElement).value as Resource['type'],
            category: (document.querySelector('[name="category"]') as HTMLInputElement).value as Resource['category'],
            description: (form.elements.namedItem('description') as HTMLTextAreaElement).value,
            uploadedBy: 'Current User', // Replace with actual user
            uploadDate: new Date(),
            fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
        };
        setResources([newResource, ...resources]);
        initialResources.unshift(newResource);

        toast({ title: "Resource Added", description: `${newResource.title} has been uploaded.` });
        setIsNewResourceDialogOpen(false);
        setNewResourceType('');
        form.reset();
    };

    const handleUpdateResource = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingResource) return;
        const form = e.currentTarget;
        const updatedResource: Resource = {
            ...editingResource,
            title: (form.elements.namedItem('edit-title') as HTMLInputElement).value,
            description: (form.elements.namedItem('edit-description') as HTMLTextAreaElement).value,
            category: (document.querySelector('[name="edit-category"]') as HTMLInputElement).value as Resource['category'],
        };
        setResources(resources.map(r => r.id === updatedResource.id ? updatedResource : r));
        const index = initialResources.findIndex(r => r.id === updatedResource.id);
        if (index !== -1) {
            initialResources[index] = updatedResource;
        }

        toast({ title: "Resource Updated", description: `${updatedResource.title} has been updated.` });
        setEditingResource(null);
    }
    
    const handleDeleteResource = () => {
        if (!resourceToDelete) return;
        setResources(resources.filter(r => r.id !== resourceToDelete.id));
        const index = initialResources.findIndex(r => r.id === resourceToDelete.id);
        if (index !== -1) {
            initialResources.splice(index, 1);
        }
        toast({ title: "Resource Deleted", description: `${resourceToDelete.title} has been removed.`, variant: "destructive" });
        setResourceToDelete(null);
    }
    
    const studyMaterials = resources.filter(r => r.type === 'Study Material');
    const officialDocs = resources.filter(r => r.type === 'Official Document');

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-headline font-bold">Resource Center</h1>
                <p className="text-muted-foreground">Find study materials, official documents, and more.</p>
            </div>
            {canManage && (
            <Dialog open={isNewResourceDialogOpen} onOpenChange={setIsNewResourceDialogOpen}>
                <DialogTrigger asChild>
                    <Button size="lg">
                        <PlusCircle className="mr-2 h-5 w-5" />
                        Add Resource
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Resource</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAddResource} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" name="title" required />
                        </div>
                         <div className="space-y-2">
                            <Label>Resource Type</Label>
                            <Select name="type" required onValueChange={(value) => setNewResourceType(value as Resource['type'])}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select resource type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {resourceTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        {newResourceType && (
                             <div className="space-y-2">
                                <Label>Category</Label>
                                <Select name="category" required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {(newResourceType === 'Study Material' ? studyCategories : docCategories).map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" name="description" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="file">File</Label>
                            <Input id="file" name="file" type="file" required />
                        </div>
                        <DialogFooter>
                            <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                            <Button type="submit">Upload</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
            )}
        </div>

        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BookCopy className="h-6 w-6"/> Study Materials</CardTitle>
                    <CardDescription>Notes, past papers, and other study aids shared by faculty and students.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Uploaded by</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {studyMaterials.map(resource => (
                                <TableRow key={resource.id}>
                                    <TableCell className="font-medium">{resource.title}</TableCell>
                                    <TableCell><Badge variant="secondary">{resource.category}</Badge></TableCell>
                                    <TableCell>{resource.uploadedBy}</TableCell>
                                    <TableCell><ClientOnly>{format(resource.uploadDate, "PPP")}</ClientOnly></TableCell>
                                    <TableCell className="text-right space-x-1">
                                        <Button asChild variant="outline" size="icon" className="h-8 w-8"><Link href={resource.fileUrl} target="_blank"><Eye className="h-4 w-4"/></Link></Button>
                                        <Button asChild size="icon" className="h-8 w-8"><Link href={resource.fileUrl} download><Download className="h-4 w-4"/></Link></Button>
                                        {canManage && (
                                            <>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditingResource(resource)}><Edit className="h-4 w-4" /></Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setResourceToDelete(resource)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                                            </>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileText className="h-6 w-6"/> Official Documents</CardTitle>
                    <CardDescription>Find academic calendars, syllabi, forms, and fee details.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Uploaded by</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                             {officialDocs.map(resource => (
                                <TableRow key={resource.id}>
                                    <TableCell className="font-medium">{resource.title}</TableCell>
                                    <TableCell><Badge variant="outline">{resource.category}</Badge></TableCell>
                                    <TableCell>{resource.uploadedBy}</TableCell>
                                    <TableCell><ClientOnly>{format(resource.uploadDate, "PPP")}</ClientOnly></TableCell>
                                    <TableCell className="text-right space-x-1">
                                        <Button asChild variant="outline" size="icon" className="h-8 w-8"><Link href={resource.fileUrl} target="_blank"><Eye className="h-4 w-4"/></Link></Button>
                                        <Button asChild size="icon" className="h-8 w-8"><Link href={resource.fileUrl} download><Download className="h-4 w-4"/></Link></Button>
                                        {canManage && (
                                            <>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditingResource(resource)}><Edit className="h-4 w-4" /></Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setResourceToDelete(resource)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                                            </>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        {canManage && (
            <>
                <Dialog open={!!editingResource} onOpenChange={(isOpen) => !isOpen && setEditingResource(null)}>
                    <DialogContent>
                        <DialogHeader><DialogTitle>Edit Resource</DialogTitle></DialogHeader>
                        <form onSubmit={handleUpdateResource} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="edit-title">Title</Label>
                                <Input id="edit-title" name="edit-title" defaultValue={editingResource?.title} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Category</Label>
                                <Select name="edit-category" defaultValue={editingResource?.category} required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {(editingResource?.type === 'Study Material' ? studyCategories : docCategories).map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-description">Description</Label>
                                <Textarea id="edit-description" name="edit-description" defaultValue={editingResource?.description} required />
                            </div>
                            <DialogFooter>
                                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                <Button type="submit">Save Changes</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
                <Dialog open={!!resourceToDelete} onOpenChange={(isOpen) => !isOpen && setResourceToDelete(null)}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Are you sure?</DialogTitle>
                            <DialogDescription>This will permanently delete the resource: {resourceToDelete?.title}.</DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                            <Button variant="destructive" onClick={handleDeleteResource}>Delete</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </>
        )}
      </main>
    </div>
  );
}
