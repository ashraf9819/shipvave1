import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserLayout } from "@/components/user-layout";
import { DollarSign, Star, TrendingUp, Landmark, Gem, Rocket, Lightbulb, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const StatCard = ({ title, value, subtext, icon: Icon, iconBgColor }: { title: string; value: string; subtext: string; icon: React.ElementType; iconBgColor?: string }) => (
  <Card className="shadow-lg">
    <CardContent className="pt-6">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-full ${iconBgColor || 'bg-primary/10'}`}>
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{title}</p>
          <p className="text-sm text-muted-foreground">{subtext}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

const SubscriptionCard = ({ title, value, subtext, icon: Icon, iconBgColor }: { title: string; value: string; subtext: string; icon: React.ElementType; iconBgColor?: string }) => (
    <Card className="shadow-lg">
        <CardContent className="pt-6">
            <div className="flex items-center gap-4">
                 <div className={`p-2 rounded-full ${iconBgColor || 'bg-primary/10'}`}>
                    <Icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                     <p className="text-xs text-muted-foreground uppercase tracking-wider">{title}</p>
                     <p className="text-sm text-muted-foreground">{subtext}</p>
                     <p className="text-2xl font-bold">{value}</p>
                </div>
            </div>
        </CardContent>
    </Card>
)

export default function DashboardPage() {
  return (
    <UserLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">User Name:</h1>
        </div>

        <Card className="bg-card/80 backdrop-blur-sm border-purple-200 shadow-xl">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <DollarSign className="h-8 w-8 text-yellow-500" />
                    <CardTitle className="text-2xl font-semibold text-purple-800">EXPENSE THIS MONTH</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <StatCard title="Monthly Income" subtext="Month income" value="$00.00" icon={TrendingUp} iconBgColor="bg-green-100" />
                    <StatCard title="Invest Wallet" subtext="Deposit" value="$00.00" icon={Landmark} iconBgColor="bg-blue-100" />
                    <StatCard title="Total Income" subtext="Total month income" value="$00.00" icon={Gem} iconBgColor="bg-sky-100" />
                    <StatCard title="Subscription" subtext="Only: $99" value="$00.00" icon={Star} iconBgColor="bg-yellow-100" />
                </div>
                 <Button className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                    <Landmark className="mr-2" /> DEPOSIT NOW
                </Button>
            </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm border-purple-200 shadow-xl">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Rocket className="h-8 w-8 text-blue-500" />
                    <CardTitle className="text-2xl font-semibold text-purple-800">BONUS PLAN</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <StatCard title="One Year Income" subtext="Year Income" value="$00.00" icon={TrendingUp} iconBgColor="bg-red-100" />
                    <StatCard title="Invest Wallet Premium" subtext="Deposit Premium" value="$00.00" icon={Landmark} iconBgColor="bg-purple-100" />
                    <div className="md:col-span-2 flex justify-center">
                        <div className="w-full md:w-1/2">
                            <SubscriptionCard title="Subscription" subtext="Only: $200" value="$00.00" icon={Star} iconBgColor="bg-pink-100" />
                        </div>
                    </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                    <Star className="mr-2" /> PREMIUM DEPOSIT
                </Button>
            </CardContent>
        </Card>
        
        <Card className="bg-card/80 backdrop-blur-sm border-purple-200 shadow-xl">
             <CardHeader>
                <div className="flex items-center gap-2">
                    <Lightbulb className="h-8 w-8 text-yellow-400" />
                    <CardTitle className="text-2xl font-semibold text-purple-800">INVESTMENT OPTIONS</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 text-center text-purple-700 font-semibold">
                <p className="text-lg">DEPOSIT ANY AMOUNT 10000 TO 10000000</p>
                <div className="flex items-center justify-center gap-2 text-xl">
                    <DollarSign className="h-6 w-6 text-green-600"/>
                    <p>100000 X 12 MONTH = 500000</p>
                </div>
                <div className="flex items-center justify-center gap-2 text-xl">
                    <Target className="h-6 w-6 text-red-600"/>
                    <p>100000 X 24 MONTH = 1200000</p>
                </div>
            </CardContent>
        </Card>

      </div>
    </UserLayout>
  );
}
