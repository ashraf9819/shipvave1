
"use client";

import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy } from "lucide-react";

export default function RankRewardPage() {
    return (
        <UserLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <header>
                    <h1 className="text-3xl font-bold font-headline flex items-center gap-3">
                        <Trophy className="text-primary" />
                        Rank Reward
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        View your current rank and the rewards you've earned.
                    </p>
                </header>

                <Card>
                    <CardHeader>
                        <CardTitle>Your Rank</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-center text-muted-foreground py-8">
                            Rank information will be displayed here.
                        </p>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Available Rewards</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-center text-muted-foreground py-8">
                            Rewards information will be displayed here.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </UserLayout>
    );
}
