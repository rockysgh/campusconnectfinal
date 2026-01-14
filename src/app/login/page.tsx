
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Chrome } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { type User } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Clear any previous session data on login page load
    localStorage.clear();
    sessionStorage.clear();
    window.dispatchEvent(new Event('storage'));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const loggedInUser = userCredential.user;

        // Fetch user profile from Firestore
        const userDocRef = doc(firestore, 'users', loggedInUser.uid);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
            throw new Error("Your user profile was not found. Please contact an administrator.");
        }

        const userData = userDoc.data() as User;

        if (userData.status !== 'Active') {
            throw new Error(`Your account status is "${userData.status}". Access is denied.`);
        }
        
        if (!userData.role) {
             throw new Error("Your user profile does not have a role assigned. Access is denied.");
        }

        // Store user data in localStorage for app-wide access
        localStorage.setItem('userName', userData.name);
        localStorage.setItem('userEmail', userData.email || '');
        localStorage.setItem('userRole', userData.role);
        if (userData.avatar) localStorage.setItem('userAvatar', userData.avatar);
        if (userData.role === 'Society Head' && userData.societyName) {
            localStorage.setItem('userSociety', userData.societyName);
        }
        
        // This event tells other open tabs to update their state
        window.dispatchEvent(new Event('storage'));

        // Redirect to the appropriate dashboard based on the role from Firestore
        switch (userData.role) {
            case 'Student': router.push('/dashboard'); break;
            case 'Faculty': router.push('/faculty-dashboard'); break;
            case 'Admin': router.push('/admin-dashboard'); break;
            case 'SuperAdmin': router.push('/super-admin-dashboard'); break;
            case 'Placement Officer': router.push('/placement-officer-dashboard'); break;
            case 'Society Head': router.push('/society-head-dashboard'); break;
            case 'Events Organizer': router.push('/events-organizer-dashboard'); break;
            case 'Library Head': router.push('/library-head-dashboard'); break;
            default: 
                // If role is unknown, sign out and show error
                throw new Error(`Invalid role "${userData.role}" found for your account.`);
        }

    } catch (error: any) {
        console.error("Login error:", error);
        toast({
            title: "Login Failed",
            description: error.message || "Invalid credentials or profile issue. Please check your details and try again.",
            variant: "destructive"
        });
        // Ensure user is signed out on any failure in this block
        if (auth.currentUser) {
           await auth.signOut();
           localStorage.clear();
           window.dispatchEvent(new Event('storage'));
        }
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background p-4">
        <Button variant="ghost" className="absolute top-4 left-4" asChild>
            <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
            </Link>
        </Button>
        <Card className="w-full max-w-md">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl font-headline">Welcome Back!</CardTitle>
                <CardDescription>
                    Log in to your Campus Connect account to continue.
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
                <Button variant="outline" className="w-full">
                <Chrome className="mr-2 h-5 w-5" />
                Sign in with Google
                </Button>
                <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                    Or continue with
                    </span>
                </div>
                </div>
                <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                    id="email" 
                    name="email" 
                    type="email" 
                    placeholder="m@example.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input 
                        id="password" 
                        name="password" 
                        type="password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                    />
                    <div className="text-right">
                        <Link
                        href="/forgot-password"
                        className="inline-block text-sm underline"
                        >
                        Forgot your password?
                        </Link>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
                <Button className="w-full" type="submit" disabled={isLoading}>
                    {isLoading ? 'Logging In...' : 'Log In'}
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="underline text-primary">
                    Sign up
                </Link>
                </div>
            </CardFooter>
            </form>
        </Card>
    </div>
  );
}
