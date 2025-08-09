
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserLayout } from "@/components/user-layout";
import { DollarSign, Star, TrendingUp, Landmark, Gem, Rocket, Briefcase, Target, Sparkles, HandCoins, ReceiptText, Award, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { RotatingMessages } from "@/components/rotating-messages";
import { differenceInDays } from 'date-fns';

interface UserData {
    investWallet?: string;
    monthlyIncome?: string;
    totalIncome?: string;
    subscription?: string;
    investWalletPremium?: string;
    oneYearIncome?: string;
    bonusSubscription?: string;
    name?: string;
    createdAt?: string;
}

const StatCard = ({ title, value, icon: Icon, isLoading, className, valueClassName }: { title: string; value: string; icon: React.ElementType; isLoading?: boolean; className?: string, valueClassName?: string }) => (
    <Card className={cn("bg-card/60 backdrop-blur-sm shadow-lg rounded-2xl border-none", className)}>
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-xl">
                <Icon className="h-6 w-6 text-primary" />
            </div>
            <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">{title}</p>
                {isLoading ? <Skeleton className="h-8 w-24 mt-1" /> : <p className={cn("text-2xl font-bold mt-1", valueClassName)}>{value}</p>}
            </div>
        </div>
      </CardContent>
    </Card>
);

export default function DashboardPage() {
    const [userData, setUserData] = useState<UserData>({});
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    const formattedUserName = (name: string) => {
        if (!name) return 'User';
        const firstLetter = name.charAt(0).toUpperCase();
        const rest = name.slice(1);
        return `${firstLetter}${rest}`;
    }

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUserData(parsedUser);
        } else {
            // Fallback for when no user is logged in, or direct access
            const storedUsers = localStorage.getItem('next-trade-users');
            if (storedUsers) {
                const users = JSON.parse(storedUsers);
                if (users.length > 0) {
                    setUserData(users[users.length - 1]);
                }
            }
        }
        setIsLoading(false);
    }, []);

    const isSubscriptionActive = () => {
        if (!userData.createdAt) {
            // If no createdAt date, consider it a legacy account with a standard subscription value.
            return userData.subscription !== "$0.00";
        }
        const accountAgeInDays = differenceInDays(new Date(), new Date(userData.createdAt));
        return accountAgeInDays <= 90;
    };

    const getSubscriptionValue = () => {
        if (isSubscriptionActive()) {
            return "FREE";
        }
        return "Ended";
    };

    const subscriptionValue = getSubscriptionValue();


  return (
    <UserLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl font-bold font-headline">
            Welcome back,{' '}
            {isLoading ? (
              <Skeleton className="h-9 w-32 inline-block" />
            ) : (
              <span className="font-headline bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shine bg-[length:200%_auto]">
                {formattedUserName(userData.name || 'User')}
              </span>
            )}
            !
          </h1>
          <p className="text-muted-foreground mt-1">Here's your financial summary for today.</p>
        </header>
        
        <RotatingMessages />

        <Card className="bg-card/60 backdrop-blur-sm shadow-xl rounded-2xl border-none">
            <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl font-semibold">
                    <ReceiptText className="h-6 w-6 text-primary" />
                    <span>Expense This Month</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard 
                        title="Monthly Income"
                        value={userData.monthlyIncome || "$0.00"} 
                        icon={TrendingUp} 
                        isLoading={isLoading}
                    />
                    <StatCard 
                        title="Invest Wallet" 
                        value={userData.investWallet || "$0.00"} 
                        icon={Landmark} 
                        isLoading={isLoading}
                    />
                    <StatCard 
                        title="Total Income" 
                        value={userData.totalIncome || "$0.00"} 
                        icon={DollarSign} 
                        isLoading={isLoading}
                    />
                    <StatCard 
                        title="Subscription" 
                        value={subscriptionValue} 
                        icon={Star} 
                        isLoading={isLoading}
                        className={subscriptionValue === "FREE" ? "relative overflow-hidden" : ""}
                        valueClassName={subscriptionValue === "FREE" ? "font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shine bg-[length:200%_auto]" : ""}
                    />
                </div>
                <div className="flex justify-center">
                    <Link href="/deposit">
                        <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold text-lg py-7 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                            <HandCoins className="mr-2" /> 
                            <span className="bg-gradient-to-r from-primary-foreground to-primary-foreground/60 bg-clip-text text-transparent animate-gradient-shine bg-[length:200%_auto]">
                                Deposit Now
                            </span>
                        </Button>
                    </Link>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm shadow-xl rounded-2xl border-none">
            <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl font-semibold">
                  <Award className="h-6 w-6 text-primary" />
                  <span>Bonus Plan Overview</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <StatCard 
                      title="One Year Income"
                      value={userData.oneYearIncome || "$0.00"}
                      icon={Rocket}
                      isLoading={isLoading}
                  />
                  <StatCard 
                      title="Invest Wallet Premium"
                      value={userData.investWalletPremium || "$0.00"}
                      icon={Briefcase}
                      isLoading={isLoading}
                  />
                  <StatCard 
                      title="Bonus Subscription"
                      value={userData.bonusSubscription || "$0.00"}
                      icon={Target}
                      isLoading={isLoading}
                  />
              </div>
              <div className="flex justify-center">
                <Link href="/premium-deposit">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold text-lg py-7 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                      <Sparkles className="mr-2" />
                      <span className="bg-gradient-to-r from-primary-foreground to-primary-foreground/60 bg-clip-text text-transparent animate-gradient-shine bg-[length:200%_auto]">
                        Activate Premium
                      </span>
                  </Button>
                </Link>
              </div>
            </CardContent>
        </Card>
        
        <Card className="bg-card/60 backdrop-blur-sm shadow-xl rounded-2xl border-none">
            <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl font-semibold">
                  <Gem className="h-6 w-6 text-primary" />
                  <span>Investment Tiers</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4 text-muted-foreground">
                <p>Deposit between $120 to $150000 to participate.</p>
                <div className="flex justify-center gap-8 pt-4">
                  <div className="p-4 rounded-lg">
                    <p className="text-sm">12-Month Plan</p>
                    <p className="text-2xl font-bold text-foreground">$1500 &rarr; $5500</p>
                  </div>
                   <div className="p-4 rounded-lg">
                    <p className="text-sm">24-Month Plan</p>
                    <p className="text-2xl font-bold text-foreground">$100,000 &rarr; $1,200,000</p>
                  </div>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm shadow-xl rounded-2xl border-none">
            <CardHeader className="text-center">
                <CardTitle className="text-lg md:text-xl font-semibold uppercase tracking-wider text-muted-foreground">
                   Trusted Worldwide
                </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center gap-2">
                    <Users className="h-10 w-10 text-primary/80 mb-2"/>
                    <p className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shine bg-[length:200%_auto]">100M+</p>
                    <p className="text-sm font-medium text-muted-foreground">ACTIVE USERS</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <Briefcase className="h-10 w-10 text-primary/80 mb-2"/>
                    <p className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shine bg-[length:200%_auto]">250K+</p>
                    <p className="text-sm font-medium text-muted-foreground">POWERED BUSINESSES</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <Heart className="h-10 w-10 text-primary/80 mb-2"/>
                    <p className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shine bg-[length:200%_auto]">500M+</p>
                    <p className="text-sm font-medium text-muted-foreground">SATISFIED CUSTOMERS</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </UserLayout>
  );
}
