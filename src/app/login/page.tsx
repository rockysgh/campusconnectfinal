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
import { ArrowLeft, Chrome, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { type User } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore } from '@/firebase';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const handleRoleRedirect = (role: User['role']) => {
    switch (role) {
        case 'Student': router.push('/dashboard'); break;
        case 'Faculty': router.push('/faculty-dashboard'); break;
        case 'Admin': router.push('/admin-dashboard'); break;
        case 'SuperAdmin': router.push('/super-admin-dashboard'); break;
        case 'Placement Officer': router.push('/placement-officer-dashboard'); break;
        case 'Society Head': router.push('/society-head-dashboard'); break;
        case 'Events Organizer': router.push('/events-organizer-dashboard'); break;
        case 'Library Head': router.push('/library-head-dashboard'); break;
        default: router.push('/dashboard'); break;
    }
  };

  const handleGoogleSignIn = async () => {
    if (isLoading) return;
    setIsLoading(true);
    setAuthError(null);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        const userDocRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
            const newUser: Omit<User, 'id'> = {
                name: user.displayName || 'New Student',
                email: user.email || '',
                role: 'Student',
                status: 'Active',
                universityId: 'university-1',
                avatar: user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`,
            };
            await setDoc(userDocRef, newUser);
            toast({ title: "Welcome!", description: "Account created successfully with Google." });
            router.push('/dashboard');
        } else {
            const userData = userDoc.data() as User;
            if (userData.status !== 'Active') {
                throw new Error(`Your account status is "${userData.status}". Contact support.`);
            }
            handleRoleRedirect(userData.role);
        }
    } catch (error: any) {
        console.error("Google Auth Error:", error);
        let message = error.message;
        
        if (error.code === 'auth/unauthorized-domain') {
            const hostname = window.location.hostname;
            message = `AUTHORIZED DOMAIN ERROR: The domain "${hostname}" is not whitelisted in your Firebase Console. Go to Authentication > Settings > Authorized Domains and add exactly: ${hostname}`;
            setAuthError(message);
        }

        toast({
            title: "Google Auth Failed",
            description: message,
            variant: "destructive"
        });
    } finally {
        setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setAuthError(null);

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const loggedInUser = userCredential.user;

        const userDocRef = doc(firestore, 'users', loggedInUser.uid);
        const userDoc = await getDoc(userDocRef);

        if (!userDoc.exists()) {
            throw new Error("Your user profile was not found. Please Sign Up first.");
        }

        const userData = userDoc.data() as User;

        if (userData.status !== 'Active') {
            throw new Error(`Your account status is currently "${userData.status}". Please wait for administrator approval.`);
        }
        
        if (!userData.role) {
             throw new Error("No role assigned to this account. Contact support.");
        }

        handleRoleRedirect(userData.role);

    } catch (error: any) {
        let message = error.message;
        if (error.code === 'auth/invalid-credential') {
            message = "Invalid email or password. If you don't have an account, please Sign Up first.";
        }
        
        toast({
            title: "Login Failed",
            description: message,
            variant: "destructive"
        });
        
        if (auth.currentUser) await auth.signOut();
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
            <CardContent className="space-y-4">
                {authError && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Configuration Required</AlertTitle>
                        <AlertDescription className="text-xs break-all">
                            {authError}
                        </AlertDescription>
                    </Alert>
                )}
                <Button variant="outline" className="w-full" type="button" onClick={handleGoogleSignIn} disabled={isLoading}>
                    <Chrome className="mr-2 h-5 w-5" />
                    Continue with Google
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
                <form onSubmit={handleLogin} className="space-y-4">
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
                    <Button className="w-full" type="submit" disabled={isLoading}>
                        {isLoading ? 'Logging In...' : 'Log In'}
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
                <div className="text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="underline text-primary">
                    Sign up
                </Link>
                </div>
            </CardFooter>
        </Card>
    </div>
  );
}
