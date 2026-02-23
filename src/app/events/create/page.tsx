
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, ArrowLeft } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { AppHeader } from '@/components/layout/header';
import { useEffect, useState } from 'react';
import { ClientOnly } from '@/components/ClientOnly';
import { useFirestore, useUser } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const eventCategories = ["Academic", "Cultural", "Sports", "Social", "Workshop", "Other"] as const;
const eventStatuses = ["Draft", "Published"] as const;

const eventFormSchema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters long.' }),
  society: z.string().min(2, { message: 'Society/Club name is required.' }),
  date: z.date({ required_error: 'A date is required.' }),
  location: z.string().optional(),
  isVirtual: z.boolean().default(false),
  virtualLink: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
  price: z.number().min(0, { message: 'Price must be 0 or more.' }),
  capacity: z.number().min(0).optional(),
  description: z.string().min(10, { message: 'Description must be at least 10 characters long.' }),
  category: z.enum(eventCategories),
  tags: z.string().optional(),
  status: z.enum(eventStatuses),
}).refine(data => {
    if (!data.isVirtual && !data.location) return false;
    return true;
  }, {
    message: "Location is required for in-person events.",
    path: ["location"],
  });

type EventFormValues = z.infer<typeof eventFormSchema>;

export default function CreateEventPage() {
  const router = useRouter();
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  const [societyName, setSocietyName] = useState('');

  useEffect(() => {
    const storedSociety = localStorage.getItem('userSociety');
    if (storedSociety) {
      setSocietyName(storedSociety);
    }
  }, []);

  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: '',
      society: societyName || '',
      date: new Date(new Date().setHours(new Date().getHours() + 24, 0, 0, 0)),
      location: '',
      isVirtual: false,
      virtualLink: '',
      price: 0,
      description: '',
      category: 'Other',
      tags: '',
      status: 'Published',
    },
  });

  useEffect(() => {
    if (societyName) {
        form.setValue('society', societyName);
    }
  }, [societyName, form]);

  async function onSubmit(values: EventFormValues) {
    if (!user) {
        toast({ title: "Auth Error", description: "You must be logged in to create an event.", variant: "destructive" });
        return;
    }

    const universityId = 'university-1';
    const eventsRef = collection(firestore, `universities/${universityId}/events`);
    
    const eventData = {
        ...values,
        universityId,
        tags: values.tags ? values.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
        imageUrl: `https://picsum.photos/seed/${Date.now()}/600/400`,
        imageHint: "event photo",
        creatorId: user.uid,
        createdAt: serverTimestamp(),
    };

    addDoc(eventsRef, eventData)
      .then(() => {
        toast({ title: 'Event Created!', description: `${values.title} has been successfully created.` });
        router.push('/events');
      })
      .catch(async (err) => {
        const error = new FirestorePermissionError({
            path: eventsRef.path,
            operation: 'create',
            requestResourceData: eventData
        });
        errorEmitter.emit('permission-error', error);
      });
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
        <AppHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
          <div className="flex items-center gap-4 mb-4">
              <Button variant="outline" size="icon" className="h-8 w-8" asChild>
                  <Link href="/events">
                      <ArrowLeft className="h-4 w-4"/>
                      <span className="sr-only">Back</span>
                  </Link>
              </Button>
            <h1 className="text-2xl font-headline font-bold">Create New Event</h1>
          </div>
          <Card>
            <CardContent className="pt-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Event Title</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Annual Tech Summit" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="society"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Organizing Society/Club</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Tech Club" {...field} disabled={!!societyName} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select an event category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {eventCategories.map(category => (
                                  <SelectItem key={category} value={category}>{category}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Status</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Set event status" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {eventStatuses.map(status => (
                                  <SelectItem key={status} value={status}>{status}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                             <FormDescription>
                                Drafts are hidden from the public list.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                  </div>
                  

                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date and Time</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={'outline'}
                                className={cn(
                                  'w-[240px] pl-3 text-left font-normal',
                                  !field.value && 'text-muted-foreground'
                                )}
                              >
                                <ClientOnly>
                                    {field.value ? (
                                    format(field.value, 'PPP p')
                                    ) : (
                                    <span>Pick a date</span>
                                    )}
                                </ClientOnly>
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) =>
                                date < new Date() || date < new Date('1900-01-01')
                              }
                              initialFocus
                            />
                             <div className="p-2 border-t border-border">
                                <Input
                                    type="time"
                                    defaultValue={field.value ? format(field.value, 'HH:mm') : ''}
                                    onChange={(e) => {
                                        const [hours, minutes] = e.target.value.split(':').map(Number);
                                        const newDate = new Date(field.value || new Date());
                                        newDate.setHours(hours, minutes);
                                        field.onChange(newDate);
                                    }}
                                />
                            </div>
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="isVirtual"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                         <FormControl>
                           <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Virtual Event
                          </FormLabel>
                          <FormDescription>
                            Check this if the event is held online.
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />

                {form.watch('isVirtual') ? (
                     <FormField
                        control={form.control}
                        name="virtualLink"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Virtual Event Link</FormLabel>
                            <FormControl>
                              <Input placeholder="https://zoom.us/..." {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                ) : (
                    <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Location</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g. Main Auditorium" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                )}
                  
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ticket Price ($)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.01" value={field.value} onChange={e => field.onChange(parseFloat(e.target.value) || 0)} />
                        </FormControl>
                         <FormDescription>
                            Enter 0 for free events.
                          </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="tags"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tags</FormLabel>
                        <FormControl>
                          <Input placeholder="tech, music, art" {...field} />
                        </FormControl>
                         <FormDescription>
                            Comma-separated list of tags.
                          </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="capacity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Capacity</FormLabel>
                        <FormControl>
                          <Input type="number" value={field.value || ''} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} />
                        </FormControl>
                         <FormDescription>
                            Leave blank for unlimited capacity.
                          </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Event Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us more about the event"
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
                    <Button type="submit">Create Event</Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </main>
    </div>
  );
}
