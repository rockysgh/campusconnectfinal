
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
    DialogHeader, _
    DialogTitle, 
    DialogTrigger,
    DialogFooter,
    DialogClose,
    DialogDescription
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Edit, Trash2, ArrowLeft } from "lucide-react";
import { users as initialUsers, User } from "@/lib/placeholder-data";
import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const roles = ["Student", "Faculty", "Admin", "Placement Officer", "Society Head", "Events Organizer", "Library Head"] as const;

export default function UserManagementPage() {
    const { toast } = useToast();
    const [userList, setUserList] = useState<User[]>(initialUsers);
    const [isNewUserDialogOpen, setIsNewUserDialogOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);

    const [newUserRole, setNewUserRole] = useState<User['role'] | ''>('');
    const [editingUserRole, setEditingUserRole] = useState<User['role'] | ''>('');


    const handleAddUser = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const role = (document.querySelector('[name="role"]') as HTMLInputElement).value as User['role'];
        const newUser: User = {
            id: `usr-${Date.now()}`,
            name: (form.elements.namedItem('name') as HTMLInputElement).value,
            email: (form.elements.namedItem('email') as HTMLInputElement).value,
            role: role,
            status: "Active",
            societyName: role === 'Society Head' ? (form.elements.namedItem('societyName') as HTMLInputElement).value : undefined,
        };
        
        const updatedUsers = [...userList, newUser];
        setUserList(updatedUsers);
        initialUsers.push(newUser);

        toast({ title: "User Added", description: `${newUser.name} has been added.` });
        setIsNewUserDialogOpen(false);
        setNewUserRole('');
        form.reset();
    };

    const handleUpdateUser = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingUser) return;
        
        const form = e.currentTarget;
        const role = (document.querySelector('[name="edit-role"]') as HTMLInputElement).value as User['role'];
        const updatedUser: User = {
            ...editingUser,
            name: (form.elements.namedItem('name') as HTMLInputElement).value,
            email: (form.elements.namedItem('email') as HTMLInputElement).value,
            role: role,
            societyName: role === 'Society Head' ? (form.elements.namedItem('societyName') as HTMLInputElement).value : undefined,
        };
        
        const updatedUsers = userList.map(u => u.id === updatedUser.id ? updatedUser : u);
        setUserList(updatedUsers);

        const userIndex = initialUsers.findIndex(u => u.id === updatedUser.id);
        if (userIndex !== -1) {
            initialUsers[userIndex] = updatedUser;
        }

        toast({ title: "User Updated", description: `${updatedUser.name}'s details have been updated.` });
        setEditingUser(null);
        setEditingUserRole('');
    }
    
    const handleDeleteUser = () => {
        if (!userToDelete) return;
        
        setUserList(userList.filter(u => u.id !== userToDelete.id));

        const userIndex = initialUsers.findIndex(u => u.id === userToDelete.id);
        if (userIndex !== -1) {
            initialUsers.splice(userIndex, 1);
        }

        toast({ title: "User Deleted", description: `${userToDelete.name} has been removed.`, variant: "destructive" });
        setUserToDelete(null);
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
            <h1 className="text-xl md:text-2xl font-semibold">User Management</h1>
        </div>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Manage Users</CardTitle>
                    <CardDescription>Add, edit, or remove user roles and access.</CardDescription>
                </div>
                <Dialog open={isNewUserDialogOpen} onOpenChange={setIsNewUserDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add User
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New User</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleAddUser} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" name="name" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" name="password" type="password" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="role">Role</Label>
                                 <Select name="role" required onValueChange={(value) => setNewUserRole(value as User['role'])}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            {newUserRole === 'Society Head' && (
                                <div className="space-y-2">
                                    <Label htmlFor="societyName">Society Name</Label>
                                    <Input id="societyName" name="societyName" required />
                                </div>
                            )}
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit">Add User</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {userList.map(user => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium">{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <Badge variant="secondary">{user.role}</Badge>
                                        {user.role === 'Society Head' && user.societyName && (
                                            <span className="text-xs text-muted-foreground mt-1">{user.societyName}</span>
                                        )}
                                    </div>
                                </TableCell>
                                 <TableCell>
                                    <Badge variant={user.status === 'Active' ? 'default' : user.status === 'Pending' ? 'secondary' : 'destructive'}>
                                        {user.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                     <Dialog open={!!editingUser && editingUser.id === user.id} onOpenChange={(isOpen) => { if (!isOpen) { setEditingUser(null); setEditingUserRole(''); }}}>
                                        <DialogTrigger asChild>
                                            <Button variant="ghost" size="icon" onClick={() => { setEditingUser(user); setEditingUserRole(user.role);}}>
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Edit User: {editingUser?.name}</DialogTitle>
                                            </DialogHeader>
                                             <form onSubmit={handleUpdateUser} className="space-y-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="edit-name">Full Name</Label>
                                                    <Input id="edit-name" name="name" defaultValue={editingUser?.name} required />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="edit-email">Email</Label>
                                                    <Input id="edit-email" name="email" type="email" defaultValue={editingUser?.email} required />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="edit-role">Role</Label>
                                                    <Select name="edit-role" defaultValue={editingUser?.role} required onValueChange={(value) => setEditingUserRole(value as User['role'])}>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select a role" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {roles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                {editingUserRole === 'Society Head' && (
                                                    <div className="space-y-2">
                                                        <Label htmlFor="societyName">Society Name</Label>
                                                        <Input id="societyName" name="societyName" defaultValue={editingUser?.societyName || ''} required />
                                                    </div>
                                                )}
                                                <DialogFooter>
                                                    <DialogClose asChild>
                                                        <Button type="button" variant="outline">Cancel</Button>
                                                    </DialogClose>
                                                    <Button type="submit">Save Changes</Button>
                                                </DialogFooter>
                                            </form>
                                        </DialogContent>
                                    </Dialog>
                                    <Dialog open={!!userToDelete && userToDelete.id === user.id} onOpenChange={(isOpen) => !isOpen && setUserToDelete(null)}>
                                        <DialogTrigger asChild>
                                            <Button variant="ghost" size="icon" onClick={() => setUserToDelete(user)}>
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Are you sure?</DialogTitle>
                                                <DialogDescription>
                                                    This action cannot be undone. This will permanently delete the user account for {user.name}.
                                                </DialogDescription>
                                            </DialogHeader>
                                            <DialogFooter>
                                                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                                                <Button variant="destructive" onClick={handleDeleteUser}>Delete</Button>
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
