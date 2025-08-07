
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserLayout } from "@/components/user-layout";
import { DollarSign, Star, TrendingUp, Landmark, Gem, Rocket, Briefcase, Target, Sparkles, HandCoins, PiggyBank, ReceiptText, Award } from "lucide-react";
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

const StatCard = ({ title, value, icon: Icon }: { title: string; value: string; icon: React.ElementType; }) => (
    <Card className="bg-card/60 backdrop-blur-sm shadow-lg rounded-2xl border-none">
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-xl">
                <Icon className="h-6 w-6 text-primary" />
            </div>
            <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">{title}</p>
                <p className="text-2xl font-bold mt-1">{value}</p>
            </div>
        </div>
      </CardContent>
    </Card>
);

export default function DashboardPage() {
    const [userData, setUserData] = useState<UserData>({});

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            setUserData(JSON.parse(storedUser));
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
    }, []);


  return (
    <UserLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-foreground">Welcome back, {userData.name || 'User'}!</h1>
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
                    />
                    <StatCard 
                        title="Invest Wallet" 
                        value={userData.investWallet || "$0.00"} 
                        icon={Landmark} 
                    />
                    <StatCard 
                        title="Total Income" 
                        value={userData.totalIncome || "$0.00"} 
                        icon={PiggyBank} 
                    />
                    <StatCard 
                        title="Subscription" 
                        value={userData.subscription || "$0.00"} 
                        icon={Star} 
                    />
                </div>
                <div className="flex justify-center">
                    <Link href="/deposit">
                        <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold text-lg py-7 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300">
                            <HandCoins className="mr-2" /> Deposit Now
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
                  />
                  <StatCard 
                      title="Invest Wallet Premium"
                      value={userData.investWalletPremium || "$0.00"}
                      icon={Briefcase}
                  />
                  <StatCard 
                      title="Bonus Subscription"
                      value={userData.bonusSubscription || "$0.00"}
                      icon={Target}
                  />
              </div>
              <div className="flex justify-center">
                <Link href="/premium-deposit">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold text-lg py-7 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300">
                      <Sparkles className="mr-2" /> Activate Premium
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
                <p>Deposit between $10,000 to $10,000,000 to participate.</p>
                <div className="flex justify-center gap-8 pt-4">
                  <div className="p-4 rounded-lg">
                    <p className="text-sm">12-Month Plan</p>
                    <p className="text-2xl font-bold text-foreground">$100,000 &rarr; $500,000</p>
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
