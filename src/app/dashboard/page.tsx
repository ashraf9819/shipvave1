
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserLayout } from "@/components/user-layout";
import { DollarSign, Star, TrendingUp, Landmark, Gem, Rocket, Briefcase, Target, Sparkles, HandCoins, ReceiptText, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { textToSpeech } from "@/ai/flows/tts-flow";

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

            const hasSpoken = sessionStorage.getItem('welcome-spoken');
            if (!hasSpoken && parsedUser.name) {
                const welcomeMessage = `Welcome back, ${formattedUserName(parsedUser.name)}`;
                
                const playAudio = async () => {
                    try {
                        const response = await textToSpeech(welcomeMessage);
                        const audio = new Audio(response.media);
                        await audio.play();
                        sessionStorage.setItem('welcome-spoken', 'true');
                    } catch (error) {
                         console.error("Audio playback failed:", error);
                         toast({
                            variant: "destructive",
                            title: "Audio Error",
                            description: "Could not play welcome message.",
                        });
                    }
                };

                // Browsers may block autoplay, so we try to play on the first user interaction
                const handleInteraction = () => {
                    if (!sessionStorage.getItem('welcome-spoken')) {
                         playAudio();
                    }
                    window.removeEventListener('click', handleInteraction);
                    window.removeEventListener('keydown', handleInteraction);
                };
                
                window.addEventListener('click', handleInteraction);
                window.addEventListener('keydown', handleInteraction);
            }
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

    const subscriptionValue = userData.subscription || "$0.00";
    const isFreeSubscription = subscriptionValue === "$0.00";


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
                        value={isFreeSubscription ? "FREE" : subscriptionValue} 
                        icon={Star} 
                        isLoading={isLoading}
                        className={isFreeSubscription ? "relative overflow-hidden" : ""}
                        valueClassName={isFreeSubscription ? "font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shine bg-[length:200%_auto]" : ""}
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
      </div>
    </UserLayout>
  );
}
