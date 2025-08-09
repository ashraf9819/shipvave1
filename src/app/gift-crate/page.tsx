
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
                        <CardTitle>Your Gifts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-center text-muted-foreground py-8">
                            You have no new gifts at the moment.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </UserLayout>
    );
}
