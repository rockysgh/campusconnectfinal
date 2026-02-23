
'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, BarChart3, PlusCircle, TrendingUp } from "lucide-react";
import Link from "next/link";
import { type Event } from "@/lib/placeholder-data";
import { format } from "date-fns";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collectionGroup, query } from "firebase/firestore";
import { ClientOnly } from "@/components/ClientOnly";
import { Badge } from "@/components/ui/badge";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, ResponsiveContainer } from "recharts";

const chartData = [
  { month: "Jan", registrations: 450 },
  { month: "Feb", registrations: 620 },
  { month: "Mar", registrations: 890 },
  { month: "Apr", registrations: 1200 },
  { month: "May", registrations: 1100 },
  { month: "Jun", registrations: 950 },
];

const chartConfig = {
  registrations: {
    label: "Registrations",
    color: "hsl(var(--primary))",
  },
};

export default function EventsOrganizerDashboard() {
  const firestore = useFirestore();
  
  const eventsQuery = useMemoFirebase(() => query(collectionGroup(firestore, 'events')), [firestore]);
  const { data: events, isLoading } = useCollection<Event>(eventsQuery);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-headline font-bold">Events Dashboard</h1>
                <p className="text-muted-foreground">Manage all campus-wide events and track engagement.</p>
            </div>
             <Button size="lg" asChild>
                <Link href="/events/create">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Create New Event
                </Link>
            </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? '...' : events?.length}</div>
              <p className="text-xs text-muted-foreground">Active and upcoming</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Global Registrations</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5,432</div>
              <p className="text-xs text-muted-foreground">Across all categories</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Engagement</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground">Attendance rate</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Feedback Score</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.8/5.0</div>
              <p className="text-xs text-muted-foreground">Community rating</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-2">
                <CardHeader>
                    <CardTitle>Registration Trends</CardTitle>
                    <CardDescription>Monthly student sign-ups for campus events.</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                    <ChartContainer config={chartConfig} className="h-full w-full">
                        <BarChart accessibilityLayer data={chartData}>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                tickFormatter={(value) => value.slice(0, 3)}
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="registrations" fill="var(--color-registrations)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Category Distribution</CardTitle>
                    <CardDescription>Popular event types this semester.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {[
                        { label: "Academic", value: "40%", color: "bg-blue-500" },
                        { label: "Cultural", value: "25%", color: "bg-purple-500" },
                        { label: "Sports", value: "20%", color: "bg-green-500" },
                        { label: "Other", value: "15%", color: "bg-gray-500" },
                    ].map((item) => (
                        <div key={item.label} className="space-y-1">
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-medium">{item.label}</span>
                                <span>{item.value}</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                <div className={`h-full ${item.color}`} style={{ width: item.value }} />
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Global Event Management</CardTitle>
                <CardDescription>Comprehensive list of all university events.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                {isLoading && <p>Loading events...</p>}
                {events?.map(event => (
                    <div key={event.id} className="flex flex-wrap items-center justify-between p-3 rounded-lg border">
                        <div>
                            <p className="font-medium flex items-center gap-2">
                                {event.title}
                                <Badge 
                                    variant={
                                        event.status === 'Published' ? 'default' : 
                                        event.status === 'Archived' ? 'outline' : 'secondary'
                                    }
                                >
                                    {event.status}
                                </Badge>
                            </p>
                            <ClientOnly>
                              <p className="text-sm text-muted-foreground">{event.date ? format(event.date.toDate(), "PPP p") : ''} • {event.society}</p>
                            </ClientOnly>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/events/${event.id}`}>Manage</Link>
                            </Button>
                            <Button variant="destructive" size="sm">Archive</Button>
                        </div>
                    </div>
                ))}
                {!isLoading && !events?.length && <p className="text-center py-4 text-muted-foreground">No events found.</p>}
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
