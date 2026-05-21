
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { University as UnivIcon, ArrowLeft, Building, MapPin, Phone, Mail, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useDoc, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { type University } from "@/lib/placeholder-data";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function AdminUniversityDetailsPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const universityId = 'university-1';

    const univRef = useMemoFirebase(() => user ? doc(firestore, 'universities', universityId) : null, [firestore, universityId, user]);
    const { data: univData, isLoading } = useDoc<University>(univRef);

    const [isEditing, setIsEditing] = useState(false);

    const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        
        const updatedData = {
            name: formData.get('name') as string,
            establishmentYear: formData.get('establishmentYear') as string,
            domain: formData.get('domain') as string,
            address: formData.get('address') as string,
            phone: formData.get('phone') as string,
            email: formData.get('email') as string,
        };

        try {
            if (!univRef) return;
            await setDoc(univRef, updatedData, { merge: true });
            toast({ title: "Institution Profile Updated", description: "The university details have been saved." });
            setIsEditing(false);
        } catch (error: any) {
            toast({ title: "Update Failed", description: error.message, variant: "destructive" });
        }
    };

    if (isLoading) return <div className="flex min-h-screen items-center justify-center">Loading University Data...</div>;

    const univ = univData || {
        name: "Campus Connect University",
        establishmentYear: "1995",
        domain: "campusconnect.edu",
        address: "Main Campus, Education Valley, Tech City - 40001",
        phone: "+1 (234) 567-8900",
        email: "admin@campusconnect.edu"
    };

    return (
        <div className="flex min-h-screen w-full flex-col">
            <AppHeader />
            <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" className="h-8 w-8" asChild>
                        <Link href="/admin-dashboard">
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                        </Button>
                        <h1 className="text-xl md:text-2xl font-semibold">University Details</h1>
                    </div>
                    
                    <Dialog open={isEditing} onOpenChange={setIsEditing}>
                        <DialogTrigger asChild>
                            <Button>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Profile
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg">
                            <DialogHeader>
                                <DialogTitle>Edit Institutional Profile</DialogTitle>
                                <DialogDescription>Update the official information for the campus.</DialogDescription>
                            </DialogHeader>
                            <form onSubmit={handleUpdate} className="space-y-4 pt-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2 col-span-2">
                                        <Label htmlFor="name">Institution Name</Label>
                                        <Input id="name" name="name" defaultValue={univ.name} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="establishmentYear">Establishment Year</Label>
                                        <Input id="establishmentYear" name="establishmentYear" defaultValue={univ.establishmentYear} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="domain">Official Domain</Label>
                                        <Input id="domain" name="domain" defaultValue={univ.domain} required />
                                    </div>
                                    <div className="space-y-2 col-span-2">
                                        <Label htmlFor="address">Campus Address</Label>
                                        <Input id="address" name="address" defaultValue={univ.address} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Contact Phone</Label>
                                        <Input id="phone" name="phone" defaultValue={univ.phone} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Contact Email</Label>
                                        <Input id="email" name="email" type="email" defaultValue={univ.email} />
                                    </div>
                                </div>
                                <DialogFooter className="pt-4">
                                    <DialogClose asChild><Button variant="outline" type="button">Cancel</Button></DialogClose>
                                    <Button type="submit">Save Changes</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Building className="h-5 w-5 text-primary" />
                                Institutional Profile
                            </CardTitle>
                            <CardDescription>Administrative overview of the campus.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4">
                                <div className="space-y-1">
                                    <p className="text-sm font-medium text-muted-foreground uppercase text-[10px]">Institution Name</p>
                                    <p className="font-semibold text-lg">{univ.name}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium text-muted-foreground uppercase text-[10px]">Establishment Year</p>
                                    <p>{univ.establishmentYear}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium text-muted-foreground uppercase text-[10px]">Domain</p>
                                    <p className="text-primary font-mono">{univ.domain}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPin className="h-5 w-5 text-primary" />
                                Contact Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="flex items-center gap-3">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <p className="text-sm">{univ.address}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <p className="text-sm">{univ.phone}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <p className="text-sm">{univ.email}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
