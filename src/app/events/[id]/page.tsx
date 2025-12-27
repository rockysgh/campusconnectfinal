
'use client';

import { useParams, notFound, useRouter } from 'next/navigation';
import { events as initialEvents, user as initialUser } from '@/lib/placeholder-data';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarIcon, MapPin, Users, DollarSign, ArrowLeft, Link as LinkIcon, Ticket } from 'lucide-react';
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

const registrationSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

export default function EventDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const eventId = params.id as string;
  const [event, setEvent] = useState(initialEvents.find((e) => e.id === eventId));
  const [userName, setUserName] = useState('User');
  const [userEmail, setUserEmail] = useState(initialUser.email);

   useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
        setUserEmail(storedEmail);
    }
    
    const handleStorageChange = () => {
        const newName = localStorage.getItem('userName');
        if (newName) {
            setUserName(newName);
        }
         const newEmail = localStorage.getItem('userEmail');
        if (newEmail) {
            setUserEmail(newEmail);
        }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const form = useForm<z.infer<typeof registrationSchema>>({
    resolver: zodResolver(registrationSchema),
    values: {
      name: userName,
      email: userEmail,
    },
  });

  if (!event) {
    // This can be changed to a proper not-found page later
    notFound();
  }

  function onRegister(values: z.infer<typeof registrationSchema>) {
    console.log(values);
    toast({
      title: 'Registration Successful!',
      description: `You have successfully registered for "${event?.title}". A confirmation has been sent to your email.`,
    });
    form.reset();
  }

  const isPastEvent = new Date(event.date) < new Date();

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
                <h1 className="text-2xl md:text-3xl font-headline font-bold truncate">{event.title}</h1>
            </div>
            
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
                                        <p className="font-semibold">{format(new Date(event.date), 'EEEE, MMMM d, yyyy')}</p>
                                        <p className="text-muted-foreground">{format(new Date(event.date), 'p')}</p>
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

                    {!isPastEvent && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Register Now</CardTitle>
                            <CardDescription>
                                {event.price > 0 ? `Secure your spot for $${event.price.toFixed(2)}.` : "This is a free event. Register to confirm your attendance."}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onRegister)} className="space-y-4">
                                <FormField
                                control={form.control}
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
                                control={form.control}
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
                                <Button type="submit" className="w-full">
                                <Ticket className="mr-2 h-4 w-4" />
                                {event.price > 0 ? 'Proceed to Payment' : 'Register for Free'}
                                </Button>
                            </form>
                        </Form>
                        </CardContent>
                    </Card>
                    )}
                    {isPastEvent && (
                        <Card className="bg-muted">
                            <CardContent className="p-6">
                                <p className="text-center text-muted-foreground font-medium">This event has already passed.</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </main>
    </div>
  );
}
