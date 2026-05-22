
'use client';

import { AppHeader } from '@/components/layout/header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Edit, Mail, MapPin, Phone, Save, User, Building2, Calendar, Fingerprint } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { updateEmail, sendEmailVerification } from 'firebase/auth';
import { cn } from '@/lib/utils';

export default function ProfilePage() {
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();
    const auth = useAuth();
    
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [userRole, setUserRole] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    useEffect(() => {
        const storedRole = localStorage.getItem('userRole');
        setUserRole(storedRole);
        
        const storedName = localStorage.getItem('userName') || '';
        const storedEmail = localStorage.getItem('userEmail') || '';
        const storedAvatar = localStorage.getItem('userAvatar') || `https://picsum.photos/seed/${storedEmail}/100/100`;

        setFirstName(storedName.split(' ')[0] || '');
        setLastName(storedName.split(' ').slice(1).join(' ') || '');
        setEmail(storedEmail);
        setAvatarUrl(storedAvatar);
    }, []);

    const handleSaveChanges = async () => {
        if (!user) {
            toast({ title: "Not Authenticated", variant: "destructive" });
            return;
        }
        setIsLoading(true);

        try {
            const newName = `${firstName} ${lastName}`.trim();
            const userDocRef = doc(firestore, 'users', user.uid);
            
            const updates: any = {};
            if (newName !== localStorage.getItem('userName')) {
                updates.name = newName;
            }
            if (avatarUrl !== localStorage.getItem('userAvatar')) {
                updates.avatar = avatarUrl;
            }

            if (email !== user.email) {
                if (!auth.currentUser) throw new Error("Not logged in");
                await updateEmail(auth.currentUser, email);
                await sendEmailVerification(auth.currentUser);
                updates.email = email;
                toast({
                    title: "Email Verification Sent",
                    description: "Please verify to complete the change.",
                });
            }

            if (Object.keys(updates).length > 0) {
                 await updateDoc(userDocRef, updates);
            }
            
            localStorage.setItem('userName', newName);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userAvatar', avatarUrl);
            window.dispatchEvent(new Event('storage'));

            toast({
                title: "Profile Updated",
                description: "Your changes have been saved.",
            });

        } catch (error: any) {
            toast({ title: "Update Failed", description: error.message, variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    };

    const handleAvatarChange = () => {
        const newAvatar = prompt("Enter new profile image URL:", avatarUrl);
        if (newAvatar) {
            setAvatarUrl(newAvatar);
        }
    }

    const getDashboardLink = () => {
        if (!userRole) return '/dashboard';
        switch(userRole) {
            case 'Admin': return '/admin-dashboard';
            case 'Faculty': return '/faculty-dashboard';
            case 'Placement Officer': return '/placement-officer-dashboard';
            case 'Society Head': return '/society-head-dashboard';
            case 'Events Organizer': return '/events-organizer-dashboard';
            case 'Library Head': return '/library-head-dashboard';
            default: return '/dashboard';
        }
    }

    const isAdmin = userRole === 'Admin';
    const isSocietyHead = userRole === 'Society Head';
    const isFaculty = userRole === 'Faculty';
    // Hide advanced tabs for management roles
    const showAdvancedTabs = !isAdmin && !isSocietyHead;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="outline" size="icon" className="h-8 w-8" asChild>
              <Link href={getDashboardLink()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
              </Link>
            </Button>
            <h1 className="text-xl font-semibold md:text-2xl">Profile Settings</h1>
          </div>

          <Tabs defaultValue="personal" className="w-full">
            <TabsList className={cn("grid w-full max-w-lg", showAdvancedTabs ? "grid-cols-3" : "grid-cols-1")}>
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              {showAdvancedTabs && <TabsTrigger value="academic">Academic Details</TabsTrigger>}
              {showAdvancedTabs && <TabsTrigger value="preferences">Preferences</TabsTrigger>}
            </TabsList>
            <TabsContent value="personal" className="mt-6">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                         <Card>
                            <CardHeader>
                                <CardTitle>Profile Picture</CardTitle>
                                <CardDescription>Update photo</CardDescription>
                            </CardHeader>
                            <CardContent className="flex flex-col items-center gap-4">
                                <Avatar className="h-32 w-32">
                                    <AvatarImage src={avatarUrl} alt={`${firstName} ${lastName}`} />
                                    <AvatarFallback>{firstName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <Button variant="outline" onClick={handleAvatarChange} disabled={isLoading}>
                                    <Edit className="mr-2 h-4 w-4"/>
                                    Change Photo
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="md:col-span-2">
                         <Card>
                            <CardHeader>
                                <CardTitle>Personal Information</CardTitle>
                                <CardDescription>Update your details</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="first-name">First Name</Label>
                                        <Input id="first-name" value={firstName} onChange={e => setFirstName(e.target.value)} disabled={isLoading} />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="last-name">Last Name</Label>
                                        <Input id="last-name" value={lastName} onChange={e => setLastName(e.target.value)} disabled={isLoading} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} disabled={isLoading}/>
                                </div>
                                 {!isAdmin && !isSocietyHead && (
                                    <>
                                        <div className="space-y-2">
                                            <Label htmlFor="phone">Phone Number</Label>
                                            <Input id="phone" type="tel" defaultValue="+91 9876543210" disabled={isLoading}/>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="address">Address</Label>
                                            <Input id="address" defaultValue="123 Campus Street" disabled={isLoading}/>
                                        </div>
                                    </>
                                 )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
                 <div className="flex justify-end mt-6">
                    <Button onClick={handleSaveChanges} disabled={isLoading}>
                        <Save className="mr-2 h-4 w-4"/>
                        {isLoading ? 'Saving...' : 'Save Changes'}
                    </Button>
                </div>
            </TabsContent>
            {showAdvancedTabs && (
            <TabsContent value="academic" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Academic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    { isFaculty ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="department">Department</Label>
                                    <Input id="department" defaultValue="Computer Science" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="teacher-id">Teacher ID</Label>
                                    <Input id="teacher-id" defaultValue="T-CS-101" />
                                </div>
                            </div>
                        </>
                    ) : (
                         <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="department">Department</Label>
                                    <Input id="department" defaultValue="Computer Science" readOnly />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="year-of-study">Year of Study</Label>
                                    <Input id="year-of-study" type="number" defaultValue="1" readOnly />
                                </div>
                            </div>
                        </>
                    )}
                </CardContent>
              </Card>
            </TabsContent>
            )}
          </Tabs>
        </main>
    </div>
  );
}
