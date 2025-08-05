
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserLayout } from "@/components/user-layout";
import { DollarSign, Star, TrendingUp, Landmark, Gem, Rocket, Lightbulb, Briefcase, Target, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";

interface UserData {
    investWallet?: string;
    monthlyIncome?: string;
    totalIncome?: string;
    subscription?: string;
    investWalletPremium?: string;
    oneYearIncome?: string;
    bonusSubscription?: string;
    name?: string;
}

const StatCard = ({ title, value, subtext, icon: Icon, cardClassName, iconContainerClassName, iconClassName }: { title: string; value: string; subtext: string; icon: React.ElementType; cardClassName?: string; iconContainerClassName?: string; iconClassName?: string; }) => (
    <Card className={`shadow-lg rounded-2xl ${cardClassName}`}>
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
            <div className={`p-1 rounded-md ${iconContainerClassName}`}>
                <Icon className={`h-4 w-4 ${iconClassName}`} />
            </div>
            <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{title}</p>
                <p className="text-sm text-muted-foreground">{subtext}</p>
                <p className="text-2xl font-bold mt-1">{value}</p>
            </div>
        </div>
      </CardContent>
    </Card>
);

const BonusPlanCard = ({ title, subtext, value, icon: Icon, containerClassName, titleClassName, valueClassName, subtextClassName }: { title: string; subtext: string; value: string; icon: React.ElementType; containerClassName?: string; titleClassName?: string; subtextClassName?: string; valueClassName?: string; }) => (
    <Card className={`rounded-2xl shadow-lg border-none ${containerClassName}`}>
        <CardContent className="pt-6 space-y-2">
            <div className="flex items-center gap-2">
                <Icon className="h-5 w-5" />
                <h3 className={`font-semibold ${titleClassName}`}>{title}</h3>
            </div>
            <p className={`text-sm ${subtextClassName}`}>{subtext}</p>
            <p className={`text-3xl font-bold ${valueClassName}`}>{value}</p>
        </CardContent>
    </Card>
)

export default function DashboardPage() {
    const [userData, setUserData] = useState<UserData>({});

    useEffect(() => {
        // NOTE: This assumes a single logged-in user. 
        // In a real app, you'd have a proper auth system to get the current user's data.
        const storedUsers = localStorage.getItem('next-trade-users');
        if (storedUsers) {
            const users = JSON.parse(storedUsers);
            // For demonstration, we'll use the last registered user.
            if (users.length > 0) {
                 setUserData(users[users.length - 1]);
            }
        }
    }, []);


  return (
    <UserLayout>
      <div className="space-y-8">
        <Card className="bg-card/80 backdrop-blur-sm shadow-xl rounded-2xl border-none">
            <CardContent className="pt-6">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, {userData.name || 'user'}! Here's your financial overview.</p>
            </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm shadow-xl rounded-2xl border-none">
            <CardHeader>
                <div className="flex items-center justify-center gap-2">
                    <div className="p-2 bg-purple-100 rounded-md">
                        <DollarSign className="h-6 w-6 text-purple-600" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-purple-700">EXPENSE THIS MONTH</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <StatCard 
                        title="MONTHLY INCOME" 
                        subtext="Month income" 
                        value={userData.monthlyIncome || "$00.00"} 
                        icon={TrendingUp} 
                        cardClassName="bg-green-100/50 border-green-200"
                        iconContainerClassName="bg-green-200"
                        iconClassName="text-green-700"
                    />
                    <StatCard 
                        title="INVEST WALLET" 
                        subtext="Deposit" 
                        value={userData.investWallet || "$00.00"} 
                        icon={Landmark} 
                        cardClassName="bg-blue-100/50 border-blue-200"
                        iconContainerClassName="bg-blue-200"
                        iconClassName="text-blue-700"
                    />
                    <StatCard 
                        title="TOTAL INCOME" 
                        subtext="Total month income" 
                        value={userData.totalIncome || "$00.00"} 
                        icon={Gem} 
                        cardClassName="bg-yellow-100/50 border-yellow-200"
                        iconContainerClassName="bg-yellow-200"
                        iconClassName="text-yellow-700"
                    />
                    <StatCard 
                        title="SUBSCRIPTION" 
                        subtext="Only: $99" 
                        value={userData.subscription || "$00.00"} 
                        icon={Star} 
                        cardClassName="bg-red-100/50 border-red-200"
                        iconContainerClassName="bg-red-200"
                        iconClassName="text-red-700"
                    />
                </div>
                <Link href="/deposit">
                    <Button className="w-full bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 text-white font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                        <Landmark className="mr-2" /> DEPOSIT NOW
                    </Button>
                </Link>
            </CardContent>
        </Card>

        <div className="space-y-6">
            <div className="flex items-center justify-center gap-2 text-primary">
                <Rocket className="h-8 w-8" />
                <h2 className="text-2xl font-bold">BONUS PLAN</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                <BonusPlanCard 
                    title="ONE YEAR INCOME"
                    subtext="Year Income"
                    value={userData.oneYearIncome || "$00.00"}
                    icon={TrendingUp}
                    containerClassName="bg-purple-100/50 border-purple-200"
                    titleClassName="text-purple-800"
                    subtextClassName="text-purple-600"
                    valueClassName="text-purple-800"
                />
                <BonusPlanCard 
                    title="Invest Wallet Premium"
                    subtext="Deposit Premium"
                    value={userData.investWalletPremium || "$00.00"}
                    icon={Briefcase}
                    containerClassName="bg-blue-100/50 border-blue-200"
                    titleClassName="text-blue-800"
                    subtextClassName="text-blue-600"
                    valueClassName="text-blue-800"
                />
            </div>
             <BonusPlanCard 
                title="SUBSCRIPTION"
                subtext="Only $200"
                value={userData.bonusSubscription || "$00.00"}
                icon={Target}
                containerClassName="bg-green-100/50 border-green-200"
                titleClassName="text-green-800"
                subtextClassName="text-green-600"
                valueClassName="text-green-800"
            />
            <Button className="w-full bg-gradient-to-r from-blue-500 to-pink-500 text-white font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                <Sparkles className="mr-2" /> PREMIUM DEPOSIT
            </Button>

            <Card className="bg-card/80 backdrop-blur-sm shadow-xl rounded-2xl border-none">
                <CardContent className="pt-6 text-center space-y-4">
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <Lightbulb className="h-6 w-6 text-yellow-500" />
                        <h3 className="text-lg font-semibold">Investment Options</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">DEPOSIT ANY AMOUNT 10,000 TO 10,000,000</p>
                    <div className="space-y-2 text-muted-foreground">
                        <p><DollarSign className="inline h-4 w-4 mr-1 text-green-500" />100,000 x 12 MONTH = 500,000</p>
                        <p><Gem className="inline h-4 w-4 mr-1 text-red-500" />100,000 x 24 MONTH = 1,200,000</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </UserLayout>
  );
}
