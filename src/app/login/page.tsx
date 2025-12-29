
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Chrome } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { type User } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { signInWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user: firebaseUser, isUserLoading } = useUser();

  const [role, setRole] = useState<User['role'] | ''>('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

   useEffect(() => {
    if (!isUserLoading && firebaseUser) {
        // User is already logged in, redirect them.
        handleSuccessfulLogin(firebaseUser.uid);
    }
  }, [firebaseUser, isUserLoading]);


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const loggedInUser = userCredential.user;

        if (role === 'Student' && !loggedInUser.emailVerified) {
             toast({
                title: "Email Not Verified",
                description: "Please check your inbox to verify your email address. You can request a new verification link if needed.",
                variant: "destructive",
                action: <Button onClick={() => sendEmailVerification(loggedInUser)}>Resend Email</Button>
            });
            await auth.signOut();
            setIsLoading(false);
            return;
        }

        await handleSuccessfulLogin(loggedInUser.uid);
    } catch (error: any) {
        console.error("Login error:", error);
        toast({
            title: "Login Failed",
            description: "Invalid credentials or role. Please check your details and try again.",
            variant: "destructive"
        });
    } finally {
        setIsLoading(false);
    }
  };

  const handleSuccessfulLogin = async (userId: string) => {
      if (!role) {
           toast({
              title: "Role Not Selected",
              description: "Please select your role to continue.",
              variant: "destructive"
          });
          if(auth.currentUser) await auth.signOut();
          return;
      }

      const userDocRef = doc(firestore, 'users', userId);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
          const user = userDoc.data() as User;
          if (user.role !== role) {
              toast({
                  title: "Role Mismatch",
                  description: "Please select the correct role for this account.",
                  variant: "destructive"
              });
              // Log out the user if role doesn't match
              await auth.signOut();
              return;
          }

          if (user.status === 'Active') {
              localStorage.setItem('userName', user.name);
              localStorage.setItem('userEmail', user.email);
              localStorage.setItem('userRole', user.role);
              if (user.avatar) localStorage.setItem('userAvatar', user.avatar);
              if (user.role === 'Society Head' && user.societyName) {
                  localStorage.setItem('userSociety', user.societyName);
              } else {
                  localStorage.removeItem('userSociety');
              }
              window.dispatchEvent(new Event('storage'));

              switch (user.role) {
                  case 'Student': router.push('/dashboard'); break;
                  case 'Faculty': router.push('/faculty-dashboard'); break;
                  case 'Admin': router.push('/admin-dashboard'); break;
                  case 'Placement Officer': router.push('/placement-officer-dashboard'); break;
                  case 'Society Head': router.push('/society-head-dashboard'); break;
                  case 'Events Organizer': router.push('/events-organizer-dashboard'); break;
                  case 'Library Head': router.push('/library-head-dashboard'); break;
                  default: router.push('/dashboard'); break;
              }
          } else if (user.status === 'Pending') {
              toast({ title: "Account Pending", description: "Your account is awaiting admin approval." });
              await auth.signOut();
          } else if (user.status === 'Denied') {
              toast({ title: "Access Denied", description: "Your registration was not approved.", variant: "destructive" });
              await auth.signOut();
          }
      } else {
          toast({ title: "Login Failed", description: "User profile not found.", variant: "destructive" });
          await auth.signOut();
      }
  }

  if (isUserLoading || firebaseUser) {
      return <div className="flex min-h-screen items-center justify-center bg-background p-4">Loading...</div>;
  }

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="relative flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
            <Button variant="ghost" className="absolute top-4 left-4" asChild>
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Link>
            </Button>
            <Card className="w-full border-none shadow-none">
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
                    <div className="space-y-2">
                        <Label htmlFor="role">Role</Label>
                        <Select required onValueChange={(value) => setRole(value as User['role'])} value={role}>
                            <SelectTrigger id="role" disabled={isLoading}>
                                <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Student">Student</SelectItem>
                                <SelectItem value="Faculty">Faculty</SelectItem>
                                <SelectItem value="Admin">Admin</SelectItem>
                                <SelectItem value="Placement Officer">Placement Officer</SelectItem>
                                <SelectItem value="Society Head">Society Head</SelectItem>
                                <SelectItem value="Events Organizer">Events Organizer</SelectItem>
                                <SelectItem value="Library Head">Library Head</SelectItem>
                            </SelectContent>
                        </Select>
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
      </div>
      <div className="hidden bg-muted lg:block relative">
         <Image
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Image"
          layout="fill"
          objectFit="cover"
          className="dark:brightness-[0.2] dark:grayscale"
        />
        <div className="absolute bottom-8 left-8 right-8 p-8 bg-black/50 text-white rounded-lg backdrop-blur-sm">
            <h2 className="text-3xl font-bold">The Future of Campus Life is Here</h2>
            <p className="mt-2 text-lg">"This platform has revolutionized how we connect and engage at our university. A must-have for every student."</p>
            <p className="mt-4 font-semibold">- Alex, Computer Science Student</p>
        </div>
      </div>
    </div>
  );
}
