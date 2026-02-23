
'use client';

import { useParams, notFound, useRouter } from 'next/navigation';
import { type Event, type User, type Feedback } from '@/lib/placeholder-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarIcon, MapPin, Users, DollarSign, ArrowLeft, Link as LinkIcon, Ticket, Tag, UserPlus, CheckCircle, Star, QrCode } from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { AppHeader } from '@/components/layout/header';
import { useEffect, useState } from 'react';
import { ClientOnly } from '@/components/ClientOnly';
import { useCollection, useDoc, useFirestore, useMemoFirebase, useUser as useAuthUser } from '@/firebase';
import { collection, doc, query, where, addDoc, serverTimestamp, updateDoc, setDoc } from 'firebase/firestore';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

// Define a type for registrations
type Registration = {
    id: string;
    userId: string;
    userName: string;
    userEmail: string;
    status: 'registered' | 'attended';
}

const registrationSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

const feedbackSchema = z.object({
    rating: z.number().min(1).max(5),
    comment: z.string().min(10, { message: 'Feedback must be at least 10 characters long.'}).max(500, { message: 'Feedback cannot exceed 500 characters.' }),
})

function FeedbackManager({ eventId, universityId }: { eventId: string, universityId: string }) {
    const firestore = useFirestore();
    const feedbackQuery = useMemoFirebase(
        () => query(collection(firestore, `universities/${universityId}/events/${eventId}/feedback`)),
        [firestore, universityId, eventId]
    );
    const { data: feedbacks, isLoading } = useCollection<Feedback>(feedbackQuery);

    if (isLoading) return <p>Loading feedback...</p>;
    if (!feedbacks || feedbacks.length === 0) return <p className="text-muted-foreground text-center py-4">No feedback has been submitted yet.</p>;

    const averageRating = feedbacks.reduce((acc, f) => acc + f.rating, 0) / feedbacks.length;

    return (
        <div className="space-y-4">
            <div className="text-center p-4 border rounded-lg bg-muted">
                <p className="text-lg font-semibold">Average Rating</p>
                <div className="flex items-center justify-center gap-1 text-2xl font-bold text-primary">
                    <Star />
                    <span>{averageRating.toFixed(1)} / 5</span>
                </div>
                 <p className="text-sm text-muted-foreground">from {feedbacks.length} reviews</p>
            </div>
            {feedbacks.map(feedback => (
                <div key={feedback.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                         <div className="flex items-center gap-2">
                             <Avatar className="h-8 w-8">
                                <AvatarImage src={`https://picsum.photos/seed/${feedback.userId}/40/40`} alt={feedback.userName} />
                                <AvatarFallback>{feedback.userName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <p className="font-semibold">{feedback.userName}</p>
                         </div>
                        <div className="flex items-center gap-1 text-yellow-500">
                           {[...Array(5)].map((_, i) => <Star key={i} className={i < feedback.rating ? "fill-current" : ""} />)}
                        </div>
                    </div>
                    <p className="text-muted-foreground mt-2 text-sm">{feedback.comment}</p>
                    <ClientOnly>
                      <p className="text-xs text-muted-foreground mt-2 text-right">{feedback.date ? format(feedback.date.toDate(), "PPP") : ''}</p>
                    </ClientOnly>
                </div>
            ))}
        </div>
    );
}


function AttendeeManager({ eventId, universityId }: { eventId: string, universityId: string }) {
    const firestore = useFirestore();
    const registrationsQuery = useMemoFirebase(
        () => query(collection(firestore, `universities/${universityId}/events/${eventId}/registrations`)),
        [firestore, universityId, eventId]
    );
    const { data: registrations, isLoading } = useCollection<Registration>(registrationsQuery);
    const { toast } = useToast();

    const handleMarkAttended = async (registration: Registration) => {
        if (!registration.id) return;
        const regDocRef = doc(firestore, `universities/${universityId}/events/${eventId}/registrations`, registration.id);
        try {
            await updateDoc(regDocRef, { status: 'attended' });
            toast({
                title: "Attendance Updated",
                description: `${registration.userName} has been marked as attended.`
            });
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    if (isLoading) return <p>Loading attendees...</p>;
    if (!registrations || registrations.length === 0) return <p className="text-muted-foreground text-center py-4">No registrations yet.</p>;

    return (
        <div className="space-y-4">
            <div className="flex justify-end mb-4">
                <Button variant="outline" onClick={() => toast({ title: "QR Scanner Active", description: "Simulator: Organizers would now point their camera at a student's ticket." })}>
                    <QrCode className="mr-2 h-4 w-4" /> Open QR Scanner
                </Button>
            </div>
            {registrations.map(reg => (
                <div key={reg.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={`https://picsum.photos/seed/${reg.userId}/40/40`} alt={reg.userName} />
                            <AvatarFallback>{reg.userName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-medium">{reg.userName}</p>
                            <p className="text-sm text-muted-foreground">{reg.userEmail}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {reg.status === 'attended' ? (
                            <Badge variant="default"><CheckCircle className="mr-2 h-4 w-4" />Attended</Badge>
                        ) : (
                            <Button size="sm" variant="outline" onClick={() => handleMarkAttended(reg)}>
                                Mark as Attended
                            </Button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}


export default function EventDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const eventId = params.id as string;
  const firestore = useFirestore();
  const { user: authUser } = useAuthUser();

  const universityId = 'university-1';
  const eventDocRef = useMemoFirebase(() => doc(firestore, `universities/${universityId}/events`, eventId), [firestore, eventId, universityId]);
  const { data: event, isLoading } = useDoc<Event>(eventDocRef);
  
  const [userName, setUserName] = useState('User');
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState<string | null>(null);

  const myRegistrationRef = useMemoFirebase(() => authUser ? doc(firestore, `universities/${universityId}/events/${eventId}/registrations`, authUser.uid) : null, [firestore, universityId, eventId, authUser]);
  const { data: myRegistration } = useDoc<Registration>(myRegistrationRef);

  const organizerRoles: User['role'][] = ['Admin', 'SuperAdmin', 'Faculty', 'Placement Officer', 'Society Head', 'Events Organizer', 'Library Head'];
  const isOrganizer = userRole ? organizerRoles.includes(userRole as User['role']) : false;

   useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) setUserName(storedName);
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) setUserEmail(storedEmail);
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) setUserRole(storedRole);
  }, []);

  const regForm = useForm<z.infer<typeof registrationSchema>>({
    resolver: zodResolver(registrationSchema),
    values: {
      name: userName,
      email: userEmail,
    },
  });

  const feedbackForm = useForm<z.infer<typeof feedbackSchema>>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: { rating: 0, comment: "" }
  })
  const [rating, setRating] = useState(0);

  useEffect(() => {
    regForm.reset({ name: userName, email: userEmail });
  }, [userName, userEmail, regForm]);

  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  if (!event) {
    return notFound();
  }

  async function onRegister(values: z.infer<typeof registrationSchema>) {
    if (!authUser) {
        toast({ title: "Login Required", description: "You must be logged in to register.", variant: "destructive" });
        return;
    }

    try {
        const registrationDocRef = doc(firestore, `universities/${universityId}/events/${eventId}/registrations`, authUser.uid);
        await setDoc(registrationDocRef, {
            userId: authUser.uid,
            userName: values.name,
            userEmail: values.email,
            status: 'registered',
            timestamp: serverTimestamp()
        });

        toast({
            title: 'Registration Successful!',
            description: `You have successfully registered for "${event?.title}".`,
        });
        regForm.reset();
    } catch (error: any) {
        toast({ title: "Registration Failed", description: error.message, variant: "destructive" });
    }
  }

  async function onFeedbackSubmit(values: z.infer<typeof feedbackSchema>) {
    if (!authUser) {
        toast({ title: "Not Authenticated", variant: "destructive" });
        return;
    }
    const feedbackCollectionRef = collection(firestore, `universities/${universityId}/events/${eventId}/feedback`);
    try {
        await addDoc(feedbackCollectionRef, {
            ...values,
            userId: authUser.uid,
            userName: authUser.displayName || userName || "Anonymous",
            date: serverTimestamp(),
        });
        toast({ title: "Feedback submitted!", description: "Thank you for your valuable feedback." });
        feedbackForm.reset();
        setRating(0);
    } catch (error: any) {
        toast({ title: "Error submitting feedback", description: error.message, variant: "destructive" });
    }
  }
  
  const isPastEvent = event.date.toDate() < new Date();
  const registrationCount = 85; // Simulated for UI
  const isFull = event.capacity ? registrationCount >= event.capacity : false;
  const defaultTab = isOrganizer && isPastEvent ? "feedback" : "details";

  return (
    <div className="flex min-h-screen w-full flex-col">
        <AppHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/events">
                        <ArrowLeft />
                        <span className="sr-only">Back to events</span>
                    </Link>
                </Button>
                <div className="flex flex-col">
                    <h1 className="text-2xl md:text-3xl font-headline font-bold truncate">{event.title}</h1>
                    <Badge variant="secondary" className="w-fit">{event.category}</Badge>
                </div>
            </div>
            
            <Tabs defaultValue={defaultTab} className="w-full">
                <TabsList className="grid w-full max-w-lg grid-cols-3">
                    <TabsTrigger value="details">Event Details</TabsTrigger>
                    {isOrganizer && <TabsTrigger value="attendees">Attendees</TabsTrigger>}
                    {isOrganizer && isPastEvent && <TabsTrigger value="feedback">Feedback</TabsTrigger>}
                </TabsList>
                <TabsContent value="details" className="mt-6">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="md:col-span-2">
                            <Card className="overflow-hidden">
                                <div className="relative w-full h-64 md:h-96">
                                    <Image
                                    src={event.imageUrl}
                                    alt={event.title}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={event.imageHint}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white">
                                        <h2 className="text-3xl font-bold">{event.title}</h2>
                                        <p className="text-lg">{event.society}</p>
                                    </div>
                                </div>
                                <CardContent className="p-6">
                                    <CardTitle className="mb-4">About this event</CardTitle>
                                    <p className="text-muted-foreground whitespace-pre-wrap">{event.description}</p>

                                    {event.tags && event.tags.length > 0 && (
                                        <div className="mt-6">
                                            <h3 className="font-semibold flex items-center gap-2 mb-2"><Tag className="h-4 w-4"/> Tags</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {event.tags.map(tag => (
                                                    <Badge key={tag} variant="outline">{tag}</Badge>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Event Details</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 text-sm">
                                    <ClientOnly>
                                        <div className="flex items-start gap-3">
                                            <CalendarIcon className="h-5 w-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-semibold">{event.date ? format(event.date.toDate(), 'EEEE, MMMM d, yyyy') : 'TBA'}</p>
                                                <p className="text-muted-foreground">{event.date ? format(event.date.toDate(), 'p') : ''}</p>
                                            </div>
                                        </div>
                                    </ClientOnly>
                                    <div className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                                        <div>
                                            <p className="font-semibold">{event.isVirtual ? 'Virtual Event' : event.location}</p>
                                            {event.isVirtual && event.virtualLink && (
                                                <a href={event.virtualLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                                                    Join Here <LinkIcon className="h-4 w-4" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                                        <div>
                                            <p className="font-semibold">{event.price > 0 ? `$${event.price.toFixed(2)}` : 'Free'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                                        <div>
                                            <p className="font-semibold">{event.society}</p>
                                            <p className="text-muted-foreground">Organizing Club</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {myRegistration ? (
                                <Card className="border-primary bg-primary/5">
                                    <CardHeader>
                                        <CardTitle className="text-primary flex items-center gap-2">
                                            <CheckCircle className="h-5 w-5" /> Registered
                                        </CardTitle>
                                        <CardDescription>You are confirmed for this event.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button className="w-full">
                                                    <Ticket className="mr-2 h-4 w-4" /> View Digital Ticket
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent className="sm:max-w-md">
                                                <DialogHeader>
                                                    <DialogTitle>Your Event Ticket</DialogTitle>
                                                    <DialogDescription>{event.title}</DialogDescription>
                                                </DialogHeader>
                                                <div className="flex flex-col items-center justify-center space-y-6 py-10">
                                                    <div className="p-4 bg-white rounded-xl border shadow-sm">
                                                        <div className="w-48 h-48 bg-muted flex items-center justify-center relative">
                                                            <QrCode className="w-40 h-40 text-black" />
                                                            <div className="absolute inset-0 flex items-center justify-center bg-white/80 opacity-0 hover:opacity-100 transition-opacity">
                                                                <p className="text-[10px] font-mono text-center text-black">UID: {authUser?.uid.substring(0, 8)}<br/>EID: {eventId.substring(0,8)}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-center space-y-1">
                                                        <p className="font-bold text-lg">{userName}</p>
                                                        <p className="text-sm text-muted-foreground">{event.date ? format(event.date.toDate(), "MMM d, yyyy • p") : ""}</p>
                                                        <p className="text-xs text-primary font-mono mt-4">Show this code at the entrance</p>
                                                    </div>
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                    </CardContent>
                                </Card>
                            ) : !isPastEvent && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>{isFull ? "Event Full" : "Register Now"}</CardTitle>
                                    <CardDescription>
                                        { isFull 
                                            ? "This event has reached capacity." 
                                            : event.price > 0 
                                                ? `Secure your spot for $${event.price.toFixed(2)}.` 
                                                : "This is a free event. Register to confirm your attendance."
                                        }
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                <Form {...regForm}>
                                    <form onSubmit={regForm.handleSubmit(onRegister)} className="space-y-4">
                                        <FormField
                                        control={regForm.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                            <FormLabel>Full Name</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                        />
                                        <FormField
                                        control={regForm.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                            <FormLabel>Email Address</FormLabel>
                                            <FormControl>
                                                <Input type="email" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                        />
                                        <Button type="submit" className="w-full" disabled={isFull}>
                                            {isFull ? "Registration Closed" : <><Ticket className="mr-2 h-4 w-4" />{event.price > 0 ? 'Proceed to Payment' : 'Register for Free'}</>}
                                        </Button>
                                    </form>
                                </Form>
                                </CardContent>
                            </Card>
                            )}
                            {isPastEvent && !isOrganizer && myRegistration && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Leave Feedback</CardTitle>
                                        <CardDescription>Let the organizers know what you thought of the event.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <Form {...feedbackForm}>
                                            <form onSubmit={feedbackForm.handleSubmit(onFeedbackSubmit)} className="space-y-4">
                                                <FormField
                                                    control={feedbackForm.control}
                                                    name="rating"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Your Rating</FormLabel>
                                                            <FormControl>
                                                                <div className="flex items-center gap-2">
                                                                    {[...Array(5)].map((_, i) => (
                                                                        <Star 
                                                                            key={i} 
                                                                            className={`h-8 w-8 cursor-pointer transition-colors ${i < (rating || field.value) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}
                                                                            onClick={() => {
                                                                                setRating(i + 1);
                                                                                field.onChange(i + 1);
                                                                            }}
                                                                        />
                                                                    ))}
                                                                </div>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={feedbackForm.control}
                                                    name="comment"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Your Comments</FormLabel>
                                                            <FormControl>
                                                                <Textarea placeholder="What did you like or dislike?" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <Button type="submit" className="w-full">Submit Feedback</Button>
                                            </form>
                                        </Form>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </div>
                </TabsContent>
                {isOrganizer && (
                    <TabsContent value="attendees" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Attendee Management</CardTitle>
                                <CardDescription>Track attendance for your event.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <AttendeeManager eventId={eventId} universityId={universityId} />
                            </CardContent>
                        </Card>
                    </TabsContent>
                )}
                 {isOrganizer && isPastEvent && (
                    <TabsContent value="feedback" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Event Feedback</CardTitle>
                                <CardDescription>See what attendees thought about your event.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <FeedbackManager eventId={eventId} universityId={universityId} />
                            </CardContent>
                        </Card>
                    </TabsContent>
                )}
            </Tabs>
        </main>
    </div>
  );
}
