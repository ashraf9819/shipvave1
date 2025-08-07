import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PremiumDepositPage() {
  return (
    <UserLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold font-headline">Premium Deposit</h1>

        <Card>
          <CardHeader>
            <CardTitle>Premium Deposit Information</CardTitle>
            <CardDescription>Details about your premium deposits.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This page is under construction.</p>
          </CardContent>
        </Card>
      </div>
    </UserLayout>
  );
}
