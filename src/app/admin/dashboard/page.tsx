
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Mic } from "lucide-react";
import { useEffect, useState } from "react";

const initialUsers = [
  { id: "1", name: "John Doe", email: "john.doe@example.com", country: "USA", mobile: "+1234567890", password: "••••••••" },
  { id: "2", name: "Jane Smith", email: "jane.smith@example.com", country: "Canada", mobile: "+1987654321", password: "••••••••" },
  { id: "3", name: "Sam Wilson", email: "sam.wilson@example.com", country: "UK", mobile: "+44123456789", password: "••••••••" },
];

function UserCard({ user }: { user: typeof initialUsers[0] }) {
  return (
    <Card className="rounded-2xl shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="person" />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-semibold text-foreground">user: {user.name}</span>
          </div>
          <span>Email address: {user.email}</span>
          <span>mobile number: {user.mobile}</span>
          <span>password: {user.password}</span>
          <span>country: {user.country || "N/A"}</span>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="mb-2 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">Expense This Month</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-5 items-end">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">INVEST WALLET</label>
                <Input className="h-12 rounded-xl" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">MONTHLY INCOME</label>
                <Input className="h-12 rounded-xl" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">TOTAL INCOME</label>
                <Input className="h-12 rounded-xl" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">SUBSCRIPTION</label>
                <Input className="h-12 rounded-xl" />
              </div>
              <Button className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">Add</Button>
            </div>
          </div>
          
          <div className="border-t pt-6">
            <h3 className="mb-2 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">Bonus Plan</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 items-end">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Invest Wallet Premium</label>
                <Input className="h-12 rounded-xl" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">ONE YEAR INCOME</label>
                <Input className="h-12 rounded-xl" />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">SUBSCRIPTION</label>
                <Input className="h-12 rounded-xl" />
              </div>
              <Button className="h-12 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold">Add</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


export default function AdminDashboardPage() {
  const [users, setUsers] = useState(initialUsers);

  useEffect(() => {
    const storedUsers = localStorage.getItem('next-trade-users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      localStorage.setItem('next-trade-users', JSON.stringify(initialUsers));
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">User Dashboard</h1>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search..." className="h-12 rounded-full bg-muted pl-10 pr-10" />
          <Mic className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        </div>
      </div>
      <div className="space-y-6">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
