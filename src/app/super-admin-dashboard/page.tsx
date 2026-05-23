
'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RemovedSuperAdminDashboard() {
    const router = useRouter();
    useEffect(() => {
        router.replace('/admin-dashboard');
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-background">
            <p className="text-muted-foreground animate-pulse">Redirecting to Admin Dashboard...</p>
        </div>
    );
}
