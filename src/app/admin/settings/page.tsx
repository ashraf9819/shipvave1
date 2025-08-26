
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from '@/hooks/use-toast';
import { Power } from 'lucide-react';
import Link from 'next/link';
import { AnimatedLogo } from '@/components/animated-logo';

const MAINTENANCE_KEY = 'next-trade-maintenance-mode';

export default function SiteSettingsPage() {
    const { toast } = useToast();
    const [isMaintenance, setIsMaintenance] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const maintenanceStatus = localStorage.getItem(MAINTENANCE_KEY) === 'true';
        setIsMaintenance(maintenanceStatus);
        const timer = setTimeout(() => setIsLoading(false), 500); // Give time for animation
        return () => clearTimeout(timer);
    }, []);

    const handleMaintenanceToggle = (enabled: boolean) => {
        setIsMaintenance(enabled);
        localStorage.setItem(MAINTENANCE_KEY, String(enabled));
        toast({
            title: `Maintenance Mode ${enabled ? 'Enabled' : 'Disabled'}`,
            description: `The user panel is now ${enabled ? 'inaccessible' : 'accessible'}.`,
        });
    };
    
    if (isLoading) {
        return <div className="flex h-screen items-center justify-center"><AnimatedLogo /></div>
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-muted/40">
            <div className="w-full max-w-2xl">
                 <div className="mb-4">
                    <Button asChild variant="outline">
                        <Link href="/admin/dashboard">
                            &larr; Back to Dashboard
                        </Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Site Settings</CardTitle>
                        <CardDescription>Manage global settings for the application.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <Label htmlFor="maintenance-mode" className="text-base font-medium flex items-center gap-2">
                                    <Power className="h-4 w-4" />
                                    Maintenance Mode
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    When enabled, all user-facing pages will show a maintenance notice.
                                </p>
                            </div>
                            <Switch
                                id="maintenance-mode"
                                checked={isMaintenance}
                                onCheckedChange={handleMaintenanceToggle}
                                aria-label="Toggle maintenance mode"
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

    