
'use client';

import { AppHeader } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { user } from '@/lib/placeholder-data';
import { ArrowLeft, Edit, Mail, MapPin, Phone, Save, User, Building2, Calendar } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Textarea } from '@/components/ui/textarea';

export default function ProfilePage() {
    const [userName, setUserName] = useState('Sagar Ruhil');
    const [userEmail, setUserEmail] = useState('sagar.ruhil@example.com');

    useEffect(() => {
        const storedName = localStorage.getItem('userName');
        if (storedName) {
            setUserName(storedName);
        }
    }, []);

    const firstName = userName.split(' ')[0] || '';
    const lastName = userName.split(' ').slice(1).join(' ') || '';

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <AppSidebar />
      <div className="flex flex-col">
        <AppHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="outline" size="icon" className="h-8 w-8" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Dashboard</span>
              </Link>
            </Button>
            <h1 className="text-xl font-semibold md:text-2xl">Profile Settings</h1>
          </div>

          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-lg">
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="academic">Academic Details</TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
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
                                    <AvatarImage src={user.avatar} alt={userName} />
                                    <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <Button variant="outline">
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
                                            <Input id="first-name" defaultValue={firstName} className="pl-9" />
                                        </div>
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="last-name">Last Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input id="last-name" defaultValue={lastName} className="pl-9" />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                     <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="email" type="email" defaultValue={userEmail} className="pl-9" />
                                    </div>
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                     <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="phone" type="tel" defaultValue="+91 9876543210" className="pl-9" />
                                    </div>
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                     <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input id="address" defaultValue="123 Campus Street, University Area, City" className="pl-9" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
                 <div className="flex justify-end mt-6">
                    <Button>
                        <Save className="mr-2 h-4 w-4"/>
                        Save Changes
                    </Button>
                </div>
            </TabsContent>
            <TabsContent value="academic" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Academic Information</CardTitle>
                  <CardDescription>
                    Update your academic details and course information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="department">Department</Label>
                            <div className="relative">
                                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="department" defaultValue="Computer Science" className="pl-9" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="year-of-study">Year of Study</Label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input id="year-of-study" type="number" defaultValue="1" className="pl-9" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="student-id">Student ID</Label>
                             <Input id="student-id" defaultValue="CS2025001" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="batch">Batch</Label>
                            <Input id="batch" defaultValue="2025-2029" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="current-courses">Current Courses</Label>
                        <Textarea 
                            id="current-courses"
                            defaultValue="CS101: Introduction to Programming\nCS102: Data Structures\nMATH101: Calculus I\nPHY101: Physics for Computer Science"
                            rows={4}
                            className="resize-none"
                        />
                    </div>
                </CardContent>
              </Card>
              <div className="flex justify-end mt-6">
                    <Button>
                        <Save className="mr-2 h-4 w-4"/>
                        Save Changes
                    </Button>
                </div>
            </TabsContent>
            <TabsContent value="preferences">
             <Card>
                <CardHeader>
                  <CardTitle>Preferences</CardTitle>
                  <CardDescription>
                    This section is under construction.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Check back soon for updates!</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
