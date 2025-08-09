
"use client";

import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift } from "lucide-react";

export default function GiftCratePage() {
    return (
        <UserLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <header>
                    <h1 className="text-3xl font-bold font-headline flex items-center gap-3">
                        <Gift className="text-primary" />
                        Gift Crate
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Check here for special gifts and rewards.
                    </p>
                </header>

                <Card>
                    <CardHeader>
                        <CardTitle>Container</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <div className="flex flex-col items-center justify-center p-12 bg-muted/50 rounded-lg border-2 border-dashed border-muted-foreground/20">
                            <div className="relative">
                                <Gift className="h-24 w-24 text-primary/30 animate-bounce" style={{ animationDuration: '2s' }} />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="h-20 w-20 bg-primary/20 rounded-full animate-ping" />
                                </div>
                            </div>
                            <p className="text-center text-muted-foreground mt-6 font-medium">
                                Your gift crate is empty for now.
                            </p>
                            <p className="text-center text-xs text-muted-foreground/80 mt-1">
                                Check back later for rewards and bonuses!
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </UserLayout>
    );
}
