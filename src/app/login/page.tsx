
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

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const demoCredentials: { [key: string]: { email: string, pass: string } } = {
      student: { email: 'student@example.com', pass: 'password' },
      faculty: { email: 'faculty@example.com', pass: 'password' },
      admin: { email: 'admin@example.com', pass: 'password' },
      'placement-officer': { email: 'placement@example.com', pass: 'password' },
      'society-head': { email: 'society@example.com', pass: 'password' },
      'events-organizer': { email: 'events@example.com', pass: 'password' },
      'library-head': { email: 'library@example.com', pass: 'password' },
  }

  useEffect(() => {
    if (role && demoCredentials[role]) {
      setEmail(demoCredentials[role].email);
      setPassword(demoCredentials[role].pass);
    } else {
      setEmail('');
      setPassword('');
    }
  }, [role]);


  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    switch (role) {
        case 'student':
            router.push('/dashboard');
            break;
        case 'faculty':
            router.push('/faculty-dashboard');
            break;
        case 'admin':
            router.push('/admin-dashboard');
            break;
        case 'placement-officer':
            router.push('/placement-officer-dashboard');
            break;
        case 'society-head':
            router.push('/society-head-dashboard');
            break;
        case 'events-organizer':
            router.push('/events-organizer-dashboard');
            break;
        case 'library-head':
            router.push('/library-head-dashboard');
            break;
        default:
            // Default to student dashboard or show an error
            router.push('/dashboard');
            break;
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
                <Select required onValueChange={setRole} value={role}>
                    <SelectTrigger id="role">
                        <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="faculty">Faculty</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="placement-officer">Placement Officer</SelectItem>
                        <SelectItem value="society-head">Society Head</SelectItem>
                        <SelectItem value="events-organizer">Events Organizer</SelectItem>
                        <SelectItem value="library-head">Library Head</SelectItem>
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
