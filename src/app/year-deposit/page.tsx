import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function YearDepositPage() {
  return (
    <UserLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold font-headline">Year Deposit</h1>

        <Card>
          <CardHeader>
            <CardTitle>Year Deposit Information</CardTitle>
            <CardDescription>Details about your yearly deposits.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This page is under construction.</p>
          </CardContent>
        </Card>
      </div>
    </UserLayout>
  );
}
