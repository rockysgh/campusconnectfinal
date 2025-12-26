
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
import { User, users } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState<User['role'] | ''>('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const demoCredentials: { [key in User['role']]?: { email: string, pass: string } } = {
      Student: { email: 'student@example.com', pass: 'password' },
      Faculty: { email: 'faculty@example.com', pass: 'password' },
      Admin: { email: 'admin@example.com', pass: 'password' },
      'Placement Officer': { email: 'placement@example.com', pass: 'password' },
      'Society Head': { email: 'society@example.com', pass: 'password' },
      'Events Organizer': { email: 'events@example.com', pass: 'password' },
      'Library Head': { email: 'library@example.com', pass: 'password' },
  }

  useEffect(() => {
    if (role && demoCredentials[role]) {
      setEmail(demoCredentials[role]!.email);
      setPassword(demoCredentials[role]!.pass);
    } else {
      setEmail('');
      setPassword('');
    }
  }, [role]);


  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user exists and is active
    const user = users.find(u => u.email === email && u.role === role);

    if (user) {
        if (user.status === 'Active') {
            localStorage.setItem('userName', user.name);
            localStorage.setItem('userEmail', user.email);
            localStorage.setItem('userRole', user.role);
            if (user.role === 'Society Head' && user.societyName) {
                localStorage.setItem('userSociety', user.societyName);
            } else {
                localStorage.removeItem('userSociety');
            }
            window.dispatchEvent(new Event('storage'));

            switch (role) {
                case 'Student':
                    router.push('/dashboard');
                    break;
                case 'Faculty':
                    router.push('/faculty-dashboard');
                    break;
                case 'Admin':
                    router.push('/admin-dashboard');
                    break;
                case 'Placement Officer':
                    router.push('/placement-officer-dashboard');
                    break;
                case 'Society Head':
                    router.push('/society-head-dashboard');
                    break;
                case 'Events Organizer':
                    router.push('/events-organizer-dashboard');
                    break;
                case 'Library Head':
                    router.push('/library-head-dashboard');
                    break;
                default:
                    router.push('/dashboard');
                    break;
            }
        } else if (user.status === 'Pending') {
            toast({
                title: "Account Pending",
                description: "Your account is awaiting admin approval. Please check back later.",
                variant: "default"
            });
        } else if (user.status === 'Denied') {
            toast({
                title: "Access Denied",
                description: "Your registration request was not approved by the administrator.",
                variant: "destructive"
            });
        }
    } else {
        toast({
            title: "Login Failed",
            description: "Invalid credentials or role. Please check your details and try again.",
            variant: "destructive"
        });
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
                    <SelectTrigger id="role">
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
            <Button className="w-full" type="submit">Log In</Button>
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
