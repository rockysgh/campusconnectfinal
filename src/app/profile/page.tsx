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
    const { user, isUserLoading } = useUser();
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
            toast({ title: "Not Authenticated", description: "You must be logged in to update your profile.", variant: "destructive" });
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

            // Handle email change
            if (email !== user.email) {
                if (!auth.currentUser) throw new Error("Not logged in for email update");
                await updateEmail(auth.currentUser, email);
                await sendEmailVerification(auth.currentUser);
                updates.email = email;
                toast({
                    title: "Email Change Pending",
                    description: "A verification link has been sent to your new email address. Please verify to complete the change.",
                });
            }

            if (Object.keys(updates).length > 0) {
                 await updateDoc(userDocRef, updates);
            }
            
            // Update local storage
            localStorage.setItem('userName', newName);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userAvatar', avatarUrl);
            window.dispatchEvent(new Event('storage'));

            toast({
                title: "Profile Updated",
                description: "Your changes have been saved successfully.",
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
            case 'SuperAdmin': return '/super-admin-dashboard';
            case 'Faculty': return '/faculty-dashboard';
            case 'Placement Officer': return '/placement-officer-dashboard';
            case 'Society Head': return '/society-head-dashboard';
            case 'Events Organizer': return '/events-organizer-dashboard';
            case 'Library Head': return '/library-head-dashboard';
            default: return '/dashboard';
        }
    }

    const isSocietyHead = userRole === 'Society Head';
    const isFaculty = userRole === 'Faculty';
    const isManagement = userRole === 'Admin' || userRole === 'SuperAdmin';
    const showAdvancedTabs = !isSocietyHead && !isManagement;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="outline" size="icon" className="h-8 w-8" asChild>
              <Link href={getDashboardLink()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Dashboard</span>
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
                                <CardDescription>Update your profile photo</CardDescription>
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
                                <CardDescription>Update your personal details</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="first-name">First Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input id="first-name" value={firstName} onChange={e => setFirstName(e.target.value)} className="pl-9" disabled={isLoading} />
                                        </div>
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="last-name">Last Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input id="last-name" value={lastName} onChange={e => setLastName(e.target.value)} className="pl-9" disabled={isLoading} />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                     <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="pl-9" disabled={isLoading}/>
                                    </div>
                                </div>
                                 {!isSocietyHead && !isManagement && (
                                    <>
                                        <div className="space-y-2">
                                            <Label htmlFor="phone">Phone Number</Label>
                                            <div className="relative">
                                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                <Input id="phone" type="tel" defaultValue="+91 9876543210" className="pl-9" disabled={isLoading}/>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="address">Address</Label>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                <Input id="address" defaultValue="123 Campus Street, University Area, City" className="pl-9" disabled={isLoading}/>
                                            </div>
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
                  <CardDescription>
                    {isFaculty ? "Update your academic details and course information" : "View your academic information"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    { isFaculty ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="department">Department</Label>
                                    <div className="relative">
                                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="department" defaultValue="Computer Science" className="pl-9" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="teacher-id">Teacher ID</Label>
                                    <div className="relative">
                                        <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="teacher-id" defaultValue="T-CS-101" className="pl-9" />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="teaching-courses">Current Courses Taught</Label>
                                <Textarea 
                                    id="teaching-courses"
                                    defaultValue="CS301: Advanced Algorithms\nCS402: Compilers\nCS501: Operating Systems"
                                    rows={4}
                                    className="resize-none"
                                />
                            </div>
                        </>
                    ) : (
                         <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="department">Department</Label>
                                    <div className="relative">
                                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="department" defaultValue="Computer Science" className="pl-9" readOnly />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="year-of-study">Year of Study</Label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="year-of-study" type="number" defaultValue="1" className="pl-9" readOnly />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="student-id">Student ID</Label>
                                    <Input id="student-id" defaultValue="CS2025001" readOnly/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="batch">Batch</Label>
                                    <Input id="batch" defaultValue="2025-2029" readOnly/>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="current-courses">Current Courses</Label>
                                <Textarea 
                                    id="current-courses"
                                    defaultValue="CS101: Introduction to Programming\nCS102: Data Structures\nMATH101: Calculus I\nPHY101: Physics for Computer Science"
                                    rows={4}
                                    className="resize-none"
                                    readOnly
                                />
                            </div>
                        </>
                    )}
                </CardContent>
              </Card>
               {isFaculty && <div className="flex justify-end mt-6">
                    <Button>
                        <Save className="mr-2 h-4 w-4"/>
                        Save Academic Info
                    </Button>
                </div>}
            </TabsContent>
            )}
            {showAdvancedTabs && (
            <TabsContent value="preferences" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Preferences</CardTitle>
                  <CardDescription>
                    Manage your account settings and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select defaultValue="en">
                        <SelectTrigger id="language" className="w-[280px]">
                            <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="es">Español</SelectItem>
                            <SelectItem value="fr">Français</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-md font-medium">Notification Preferences</h3>
                    <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="email-notifications" defaultChecked/>
                            <Label htmlFor="email-notifications">Email Notifications</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="sms-notifications" />
                            <Label htmlFor="sms-notifications">SMS Notifications</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="event-reminders" defaultChecked/>
                            <Label htmlFor="event-reminders">Event Reminders</Label>                         </div>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="deadline-alerts" defaultChecked/>
                            <Label htmlFor="deadline-alerts">Deadline Alerts</Label>
                        </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-md font-medium">Privacy Settings</h3>
                    <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="profile-visible" defaultChecked/>
                            <Label htmlFor="profile-visible">Make profile visible to other students</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="show-courses" defaultChecked/>
                            <Label htmlFor="show-courses">Show enrolled courses on profile</Label>
                        </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="flex justify-end mt-6">
                <Button>
                  <Save className="mr-2 h-4 w-4" />
                  Save Preferences
                </Button>
              </div>
            </TabsContent>
            )}
          </Tabs>
        </main>
    </div>
  );
}
