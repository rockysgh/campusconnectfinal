'use client';
import { AppHeader } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function SuperAdminSettingsPage() {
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
                    <h1 className="text-xl md:text-2xl font-semibold">Global System Settings</h1>
                </div>
                <div className="grid gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>General Configuration</CardTitle>
                            <CardDescription>Adjust high-level platform behavior.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between space-x-2">
                                <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                                <Switch id="maintenance-mode" />
                            </div>
                            <div className="flex items-center justify-between space-x-2">
                                <Label htmlFor="public-signups">Allow Public Signups</Label>
                                <Switch id="public-signups" defaultChecked />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
