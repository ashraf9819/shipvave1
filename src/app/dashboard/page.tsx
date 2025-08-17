
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserLayout } from "@/components/user-layout";
import { DollarSign, Star, TrendingUp, Landmark, Gem, Rocket, Briefcase, Target, Sparkles, HandCoins, ReceiptText, Award, Users, Heart, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { addDays } from 'date-fns';
import { AdsBanner } from "@/components/ads-banner";

interface UserData {
    investWallet?: string;
    monthlyIncome?: string;
    totalIncome?: string;
    subscription?: string;
    investWalletPremium?: string;
    oneYearIncome?: string;
    bonusSubscription?: string;
    name?: string;
    id?: string;
    createdAt?: string;
    subscriptionEndDate?: string;
    subscriptionFeeDeducted?: boolean;
}

const StatCard = ({ title, value, icon: Icon, isLoading, className, valueClassName, children, tooltip, subscriptionInfo }: { title: string; value?: string; icon: React.ElementType; isLoading?: boolean; className?: string, valueClassName?: string, children?: React.ReactNode, tooltip?: string, subscriptionInfo?: boolean }) => (
    <Card className={cn("bg-card/60 backdrop-blur-sm shadow-lg rounded-2xl border-none", className)}>
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-xl">
                <Icon className="h-6 w-6 text-primary" />
            </div>
            <div>
                <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider">{title}</p>
                    {tooltip && (
                         <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-primary/10">
                                    <Info className="h-4 w-4 text-muted-foreground" />
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2"><Info className="h-5 w-5 text-primary"/> Premium Wallet Information</DialogTitle>
                                    <DialogDescription>
                                        Here are the details about our premium investment plan.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-2 text-sm">
                                    <p><strong className="font-semibold text-foreground">💡 Investment Options:</strong> Deposit minimum 1k to 10m.</p>
                                    <p><strong className="font-semibold text-foreground">💰 Example Return:</strong> A 100k investment for 12 months can yield up to 500k.</p>
                                </div>
                            </DialogContent>
                        </Dialog>
                    )}
                    {subscriptionInfo && (
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-primary/10">
                                    <Info className="h-4 w-4 text-muted-foreground" />
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle className="flex items-center gap-2"><Info className="h-5 w-5 text-primary"/> Subscription Information</DialogTitle>
                                </DialogHeader>
                                <div className="text-sm">
                                    <p>A fee of $99 will be deducted from your invest wallet upon the expiration of the subscription validity period.</p>
                                </div>
                            </DialogContent>
                        </Dialog>
                    )}
                </div>
                {isLoading ? <Skeleton className="h-8 w-24 mt-1" /> : (
                    children || <p className={cn("text-2xl font-bold mt-1", valueClassName)}>{value}</p>
                )}
            </div>
        </div>
      </CardContent>
    </Card>
);

const SubscriptionTimer = ({ expiryDate }: { expiryDate: Date }) => {
    const calculateTimeLeft = () => {
        const difference = +expiryDate - +new Date();
        let timeLeft = {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
        };

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearTimeout(timer);
    });

    const formatTime = (time: number) => time.toString().padStart(2, '0');

    return (
        <div className="mt-1 font-bold">
             <div className="grid grid-cols-4 gap-1 text-center">
                <div className="text-sm">{formatTime(timeLeft.days)}</div>
                <div className="text-sm">{formatTime(timeLeft.hours)}</div>
                <div className="text-sm">{formatTime(timeLeft.minutes)}</div>
                <div className="text-sm">{formatTime(timeLeft.seconds)}</div>
                <div className="text-xs font-light text-muted-foreground">DAYS</div>
                <div className="text-xs font-light text-muted-foreground">HRS</div>
                <div className="text-xs font-light text-muted-foreground">MIN</div>
                <div className="text-xs font-light text-muted-foreground">SEC</div>
            </div>
        </div>
    );
};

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
    
    const getSubscriptionStatus = (user: UserData) => {
        if (user.subscriptionEndDate) {
            const expiryDate = new Date(user.subscriptionEndDate);
            const isActive = new Date() < expiryDate;
            return { isActive, expiryDate, isLegacy: false, isCustom: true };
        }
        
        if (!user.createdAt) {
            const isActive = user.subscription !== "$0.00" && user.subscription !== undefined;
            return { isActive, isLegacy: true, isCustom: false };
        }
        
        const registrationDate = new Date(user.createdAt);
        const expiryDate = addDays(registrationDate, 90);
        const isActive = new Date() < expiryDate;
        
        return { isActive, expiryDate, isLegacy: false, isCustom: false };
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            const loggedInUser: UserData = JSON.parse(storedUser);
            // Fetch the latest user data from the full list to get updates from admin
            const allUsers: UserData[] = JSON.parse(localStorage.getItem('next-trade-users') || '[]');
            let latestUserData = allUsers.find((u: any) => u.id === loggedInUser.id) || loggedInUser;
            
            // --- Subscription Fee Deduction Logic ---
            const { isActive } = getSubscriptionStatus(latestUserData);
            if (!isActive && !latestUserData.subscriptionFeeDeducted) {
                const investWalletStr = latestUserData.investWallet?.replace('$', '') || '0';
                let investWalletBalance = parseFloat(investWalletStr);

                if (investWalletBalance >= 99) {
                    investWalletBalance -= 99;
                    latestUserData.investWallet = `$${investWalletBalance.toFixed(2)}`;
                    latestUserData.subscriptionFeeDeducted = true; // Mark as deducted

                    // Update localStorage for logged-in user
                    localStorage.setItem('next-trade-logged-in-user', JSON.stringify(latestUserData));

                    // Update user in the main user list
                    const userIndex = allUsers.findIndex(u => u.id === latestUserData.id);
                    if (userIndex !== -1) {
                        allUsers[userIndex] = latestUserData;
                        localStorage.setItem('next-trade-users', JSON.stringify(allUsers));
                    }
                    
                    toast({
                        title: "Subscription Fee Deducted",
                        description: "$99 has been deducted from your Invest Wallet for your subscription renewal.",
                    });
                } else {
                    toast({
                        variant: "destructive",
                        title: "Subscription Fee Due",
                        description: "Your subscription has expired. Please add funds to your Invest Wallet to renew.",
                    });
                }
            }

            setUserData(latestUserData);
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
    }, [toast]);
    
    const { isActive: isSubscriptionActive, expiryDate, isLegacy, isCustom } = getSubscriptionStatus(userData);


  return (
    <UserLayout>
      <div className="space-y-8">
        <header className="relative md:flex md:justify-between md:items-start">
            <div>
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
            </div>
          <div className="mt-4 md:mt-0">
             <AdsBanner />
          </div>
        </header>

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
                        icon={Star} 
                        isLoading={isLoading}
                        className={isSubscriptionActive ? "relative overflow-hidden" : ""}
                        subscriptionInfo={true}
                    >
                       {!isLoading && (
                            isSubscriptionActive ? (
                                (isCustom || !isLegacy) && expiryDate ? (
                                    <SubscriptionTimer expiryDate={expiryDate} />
                                ) : (
                                    <p className="text-2xl font-bold mt-1 font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shine bg-[length:200%_auto]">FREE</p>
                                )
                            ) : (
                                <p className="text-2xl font-bold mt-1">$99</p>
                            )
                        )}
                    </StatCard>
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
                      title="Yearly Income"
                      value={userData.oneYearIncome || "$0.00"}
                      icon={Rocket}
                      isLoading={isLoading}
                  />
                  <StatCard 
                      title="Premium Wallet"
                      value={userData.investWalletPremium || "$0.00"}
                      icon={Briefcase}
                      isLoading={isLoading}
                      tooltip="💡 Investment Options, Deposit minimum 1k to 10m, 💰100k X 12 Month = 500k"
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
