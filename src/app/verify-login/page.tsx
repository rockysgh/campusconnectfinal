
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
import { useToast } from '@/hooks/use-toast';
import { type User } from '@/lib/placeholder-data';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function VerifyLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Hardcoded master code for simulation
  const MASTER_CODE = "123456";

  useEffect(() => {
    // If the user lands here without a pending 2FA session, redirect them to login.
    const pendingUserId = sessionStorage.getItem('pending-2fa-userId');
    if (!pendingUserId) {
      toast({
        title: "Session Expired",
        description: "Please log in again to continue.",
        variant: "destructive"
      });
      router.replace('/login');
    }
  }, [router, toast]);


  const handleVerification = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const pendingRole = sessionStorage.getItem('pending-2fa-role') as User['role'];

    if (code === MASTER_CODE) {
      toast({
        title: 'Verification Successful!',
        description: 'You are now logged in.',
      });

      // Clear the pending state from session storage
      sessionStorage.removeItem('pending-2fa-userId');
      sessionStorage.removeItem('pending-2fa-role');

      // Redirect to the appropriate dashboard based on the role stored during login
      switch (pendingRole) {
        case 'Student': router.push('/dashboard'); break;
        case 'Faculty': router.push('/faculty-dashboard'); break;
        case 'Placement Officer': router.push('/placement-officer-dashboard'); break;
        case 'Society Head': router.push('/society-head-dashboard'); break;
        case 'Events Organizer': router.push('/events-organizer-dashboard'); break;
        case 'Library Head': router.push('/library-head-dashboard'); break;
        default: router.push('/login'); break; // Fallback to login
      }
    } else {
      toast({
        title: 'Verification Failed',
        description: 'The code you entered is incorrect. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <form onSubmit={handleVerification}>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Check Your Email</CardTitle>
            <CardDescription>
              We've sent a 6-digit verification code to your email address. Enter it below to continue.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Input
                id="verification-code"
                placeholder="- - - - - -"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                disabled={isLoading}
                maxLength={6}
                className="text-center text-2xl font-mono tracking-[1em]"
              />
            </div>
            <div className="text-sm text-center text-muted-foreground">
                Didn't receive a code? <Link href="#" className="underline">Resend code</Link>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading ? 'Verifying...' : 'Verify'}
            </Button>
            <Button variant="ghost" className="w-full" asChild>
              <Link href="/login">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Log In
              </Link>
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

    