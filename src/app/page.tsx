
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Calendar, Users, CheckCircle, Sparkles, ShieldCheck, Zap, Briefcase, BookOpen } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import { useEffect, useState } from 'react';

const features = [
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: 'Event Management',
    description: 'Discover and register for campus events, workshops, and cultural fests with digital ticketing.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Societies & Clubs',
    description: 'Explore student organizations, join clubs, and connect with like-minded peers.',
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    title: 'Placement Hub',
    description: 'Access job listings, internships, and career resources all in one place.',
  },
    {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Resource Center',
    description: 'Study materials, academic calendars, and important documents at your fingertips.',
  },
];

export default function LandingPage() {
    const [heroImage, setHeroImage] = useState(PlaceHolderImages[0]);

    useEffect(() => {
        setHeroImage(PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)]);
    }, [])

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-headline font-semibold text-primary text-lg">
            Campus Connect
          </Link>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 md:translate-x-4">
                <ThemeToggle />
                <Button variant="ghost" asChild>
                <Link href="/login">Log In</Link>
                </Button>
                <Button asChild>
                <Link href="/signup">Sign Up</Link>
                </Button>
            </div>
            <div className="flex items-center gap-2 md:hidden">
                <ThemeToggle />
                <Button asChild size="sm">
                    <Link href="/login">Get Started</Link>
                </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative py-20 md:py-32 overflow-hidden">
        <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
          >
            <div className="blur-[106px] h-56 bg-gradient-to-br from-primary to-purple-400 dark:from-blue-700"></div>
            <div className="blur-[106px] h-32 bg-gradient-to-r from-cyan-400 to-sky-300 dark:to-indigo-600"></div>
        </div>
          <div className="container mx-auto relative text-center px-4 md:px-6">
            <div className="mb-8 flex justify-center">
                <div
                    className="relative inline-flex items-center gap-2 justify-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-lg transition-colors"
                >
                    <Sparkles className="h-5 w-5 text-yellow-400" />
                    <span>Your complete campus companion</span>
                </div>
            </div>
            <h1 className="text-4xl font-headline font-bold sm:text-5xl md:text-6xl lg:text-7xl tracking-tight">
              Your Central Hub for <span className="text-primary">Campus Life</span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground md:text-xl">
              Connecting students, societies, and opportunities. Everything you need to thrive at university, all in one place.
            </p>
            <div className="mt-8 flex justify-center gap-x-6 gap-y-4">
              <Button size="lg" asChild className="rounded-full px-8">
                <Link href="/signup">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <span className="font-medium">Secure & Private</span>
                </div>
                <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <span className="font-medium">Instant Access</span>
                </div>
                <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="font-medium">Campus Community</span>
                </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-28 bg-card">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-headline font-bold sm:text-4xl">Why Campus Connect?</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
                We provide the tools to streamline your university experience, from academics to social life.
              </p>
            </div>
            <div className="mt-16 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, i) => (
                <Card key={i} className="flex flex-col items-center p-8 text-center shadow-lg hover:shadow-primary/20 transition-all hover:-translate-y-1 h-full">
                    <div className="p-4 bg-primary/10 rounded-full mb-6 shrink-0">
                        {feature.icon}
                    </div>
                    <CardTitle className="text-xl mb-4">{feature.title}</CardTitle>
                    <CardContent className="p-0 flex-grow">
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-4 md:px-6">
                <div>
                    <h2 className="text-3xl font-headline font-bold sm:text-4xl">Built for students, by students</h2>
                    <p className="mt-4 text-muted-foreground text-lg">
                        Campus Connect streamlines your college experience with features designed to keep you connected, informed, and ahead.
                    </p>
                     <ul className="mt-6 space-y-4">
                        <li className="flex items-start gap-3">
                            <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-lg">Digital event tickets with QR codes</h3>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                             <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-lg">Personalized dashboard for your activities</h3>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                             <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-lg">Real-time notifications and updates</h3>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                             <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-lg">Connect with campus community</h3>
                            </div>
                        </li>
                     </ul>
                </div>
                <div className="relative h-80 rounded-xl flex items-center justify-center bg-card shadow-2xl p-8 border border-border">
                    <div className="text-center">
                        <div className="inline-block p-4 bg-primary/20 rounded-lg">
                            <div className="p-4 text-4xl font-bold bg-primary text-primary-foreground rounded-md h-20 w-20 flex items-center justify-center">
                                C
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold mt-4 font-headline">Campus Connect</h3>
                        <p className="text-muted-foreground">Your college community portal</p>
                    </div>
                </div>
            </div>
        </section>
      </main>

      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="font-headline font-bold text-primary text-xl">Campus Connect</div>
                <nav className="flex gap-6 text-sm text-muted-foreground">
                    <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
                    <Link href="#" className="hover:text-primary transition-colors">Contact Support</Link>
                </nav>
                <p className="text-muted-foreground text-sm">&copy; {new Date().getFullYear()} Campus Connect. All rights reserved.</p>
            </div>
        </div>
      </footer>
    </div>
  );
}
