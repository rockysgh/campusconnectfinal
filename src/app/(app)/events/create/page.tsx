
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { societies, events } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const formSchema = z.object({
  title: z.string().min(2, {
    message: 'Title must be at least 2 characters.',
  }),
  description: z.string().min(10, {
    message: 'Description must be at least 10 characters.',
  }),
  society: z.string().min(1, { message: 'Please select a society.' }),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Please enter a valid date and time.',
  }),
  location: z.string(),
  isVirtual: z.boolean().default(false),
  virtualLink: z.string().optional(),
  price: z.coerce.number().min(0, { message: 'Price must be a positive number.' }).default(0),
  imageUrl: z.string().url({ message: 'Please enter a valid image URL.' }),
}).refine(data => !data.isVirtual ? !!data.location : true, {
    message: 'Location is required for in-person events.',
    path: ['location'],
}).refine(data => data.isVirtual ? !!data.virtualLink : true, {
    message: 'Virtual link is required for virtual events.',
    path: ['virtualLink'],
});


export default function CreateEventPage() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      society: '',
      date: '',
      location: '',
      isVirtual: false,
      virtualLink: '',
      price: 0,
      imageUrl: '',
    },
  });

  const isVirtual = form.watch('isVirtual');

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newEvent = {
        ...values,
        id: `evt-${Date.now()}`,
        imageHint: 'custom event',
        date: new Date(values.date).toISOString(),
    };
    events.unshift(newEvent);
    toast({
      title: 'Event Created!',
      description: `The event "${values.title}" has been successfully created.`,
    });
    router.push('/events');
  }

  return (
    <div className="container mx-auto p-4 md:p-6">
       <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="icon" asChild>
            <Link href="/events">
                <ArrowLeft />
                <span className="sr-only">Back to events</span>
            </Link>
        </Button>
        <h1 className="text-3xl font-headline font-bold">Create New Event</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Event Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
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
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a society" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {societies.map((society) => (
                            <SelectItem key={society.id} value={society.name}>
                              {society.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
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
                        placeholder="Tell us a little bit about the event"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date and Time</FormLabel>
                      <FormControl>
                        <Input type="datetime-local" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Ticket Price</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="Enter 0 for free events" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
              </div>

              <FormField
                control={form.control}
                name="isVirtual"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Virtual Event</FormLabel>
                      <FormDescription>
                        Is this event going to be held online?
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              
              {isVirtual ? (
                <FormField
                  control={form.control}
                  name="virtualLink"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Virtual Event Link</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. https://zoom.us/..." {...field} />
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

              <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel>Event Image URL</FormLabel>
                      <FormControl>
                          <Input placeholder="https://example.com/image.png" {...field} />
                      </FormControl>
                      <FormDescription>
                        Link to an image for the event banner. You can use a service like <a href="https://picsum.photos/" target="_blank" rel="noopener noreferrer" className="text-primary underline">Lorem Picsum</a>.
                      </FormDescription>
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
    </div>
  );
}

