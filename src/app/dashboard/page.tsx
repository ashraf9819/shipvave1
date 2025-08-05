import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserLayout } from "@/components/user-layout";
import { DollarSign, CalendarDays, KeyRound, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

const StatCard = ({ title, value, icon: Icon }: { title: string; value: string; icon: React.ElementType }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

const InfoItem = ({ label, value, code = false, copyable = false }: { label: string; value: string; code?: boolean; copyable?: boolean }) => (
  <div className="flex justify-between items-center py-3 border-b">
    <p className="text-sm text-muted-foreground">{label}</p>
    <div className="flex items-center gap-2">
      <p className={code ? "font-code text-sm" : "text-sm font-medium"}>{value}</p>
      {copyable && (
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <Copy className="h-4 w-4" />
        </Button>
      )}
    </div>
  </div>
);

export default function DashboardPage() {
  return (
    <UserLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-headline mb-1">Welcome, User!</h1>
          <p className="text-muted-foreground">Here's a summary of your account.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <StatCard title="Total Income" value="$1,234.56" icon={DollarSign} />
          <StatCard title="Monthly Income" value="$567.89" icon={DollarSign} />
          <StatCard title="Subscription" value="$29.99" icon={DollarSign} />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>About Me</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
                <InfoItem label="Referral ID" value="NXT12345XYZ" code copyable />
                <InfoItem label="Deposit Amount" value="$500.00" />
                <InfoItem label="Date of Joining" value="2023-01-15" />
                <InfoItem label="Date of Top up" value="2024-05-20" />
            </div>
          </CardContent>
        </Card>
      </div>
    </UserLayout>
  );
}
