'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SuperAdminAnalyticsPage() {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <AppHeader />
            <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" className="h-8 w-8" asChild>
                    <Link href="/super-admin-dashboard">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                    </Button>
                    <h1 className="text-xl md:text-2xl font-semibold">System Analytics</h1>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5" />
                            Platform Metrics
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[400px] flex items-center justify-center text-muted-foreground border-t">
                        Detailed system usage and engagement metrics will appear here once data accumulates.
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
