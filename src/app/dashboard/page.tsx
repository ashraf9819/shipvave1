import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserLayout } from "@/components/user-layout";
import { DollarSign, Star, TrendingUp, Landmark, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";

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

export default function DashboardPage() {
  return (
    <UserLayout>
      <div className="space-y-8">
        <Card className="bg-card/80 backdrop-blur-sm shadow-xl rounded-2xl border-none">
            <CardContent className="pt-6">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, adad! Here's your financial overview.</p>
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
                        value="$00.00" 
                        icon={TrendingUp} 
                        cardClassName="bg-green-100/50 border-green-200"
                        iconContainerClassName="bg-green-200"
                        iconClassName="text-green-700"
                    />
                    <StatCard 
                        title="INVEST WALLET" 
                        subtext="Deposit" 
                        value="$00.00" 
                        icon={Landmark} 
                        cardClassName="bg-blue-100/50 border-blue-200"
                        iconContainerClassName="bg-blue-200"
                        iconClassName="text-blue-700"
                    />
                    <StatCard 
                        title="TOTAL INCOME" 
                        subtext="Total month income" 
                        value="$00.00" 
                        icon={Gem} 
                        cardClassName="bg-yellow-100/50 border-yellow-200"
                        iconContainerClassName="bg-yellow-200"
                        iconClassName="text-yellow-700"
                    />
                    <StatCard 
                        title="SUBSCRIPTION" 
                        subtext="Only: $99" 
                        value="$00.00" 
                        icon={Star} 
                        cardClassName="bg-red-100/50 border-red-200"
                        iconContainerClassName="bg-red-200"
                        iconClassName="text-red-700"
                    />
                </div>
                 <Button className="w-full bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 text-white font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                    <Landmark className="mr-2" /> DEPOSIT NOW
                </Button>
            </CardContent>
        </Card>
      </div>
    </UserLayout>
  );
}
