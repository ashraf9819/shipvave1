
"use client";

import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift, CalendarDays, Wallet, Box } from "lucide-react";
import { useEffect, useState } from "react";

interface UserData {
    monthlyRent?: string;
    containerWallet?: string;
    containerValue?: string; // This might be calculated or static
}

const StatCard = ({ title, value, icon: Icon, description }: { title: string; value: string; icon: React.ElementType; description?: string }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </CardContent>
    </Card>
);

export default function GiftCratePage() {
    const [userData, setUserData] = useState<UserData>({});

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            setUserData(JSON.parse(storedUser));
        }
    }, []);

    const containerValue = (parseFloat(userData.containerWallet?.replace('C', '') || '0') / 10).toFixed(2);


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

                <div className="grid gap-4 md:grid-cols-3">
                    <StatCard title="Monthly Rent" value={userData.monthlyRent || "$0.00"} icon={CalendarDays} />
                    <StatCard title="Container Wallet" value={userData.containerWallet || "0C"} icon={Wallet} />
                    <StatCard title="Container Value" value={`$${containerValue}`} icon={Box} description="($1 = 10C)" />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <div className="flex flex-col items-center justify-center p-12 bg-muted/50 rounded-lg border-2 border-dashed border-muted-foreground/20">
                            <Gift className="h-24 w-24 text-primary/30 animate-pulse" />
                            <p className="text-center text-muted-foreground mt-6 font-medium">
                                Additional details will be displayed here.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </UserLayout>
    );
}
