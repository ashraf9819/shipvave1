
"use client";

import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, User, Lock, Mail, Phone, Globe, Calendar, KeyRound, Copy } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface UserProfile {
    name?: string;
    email?: string;
    mobile?: string;
    country?: string;
    id?: string;
}

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<UserProfile>({});

    useEffect(() => {
        const storedUsers = localStorage.getItem('next-trade-users');
        if (storedUsers) {
            const users = JSON.parse(storedUsers);
            // Assuming the last registered user is the logged in one
            if (users.length > 0) {
                setUser(users[users.length - 1]);
            }
        }
    }, []);

  return (
    <UserLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold font-headline">My Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your account settings and password.</p>
        </header>

        <Card className="overflow-hidden">
            <div className="bg-muted/50 p-6">
                 <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="person" />
                        <AvatarFallback>{user.name ? user.name.charAt(0) : 'U'}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h2 className="text-xl font-semibold">{user.name || "User"}</h2>
                        <p className="text-sm text-muted-foreground">{user.email || "user@example.com"}</p>
                    </div>
                </div>
            </div>
            <Separator />
            <CardContent className="p-6">
                <form className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="fullname">Full Name</Label>
                        <Input id="fullname" defaultValue={user.name} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" defaultValue={user.email} disabled />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="contact">Contact Number</Label>
                        <Input id="contact" type="tel" defaultValue={user.mobile} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Input id="country" defaultValue={user.country || 'United States'} disabled />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="userId">User ID</Label>
                        <div className="relative">
                            <Input id="userId" defaultValue={user.id} disabled className="pr-10" />
                            <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                                <Copy className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                     <div className="md:col-span-2 flex justify-end">
                         <Button type="submit">Save Changes</Button>
                    </div>
                </form>
            </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
            <CardDescription>For your security, we recommend using a strong password.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4 max-w-md">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-new-password">Confirm New Password</Label>
                <Input id="confirm-new-password" type="password" />
              </div>
              <Button type="submit" variant="secondary">Update Password</Button>
            </form>
          </CardContent>
        </Card>

         <Card>
            <CardHeader>
                <CardTitle>Log Out</CardTitle>
                <CardDescription>End your current session.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button variant="destructive" className="w-full md:w-auto" onClick={() => router.push('/login')}>
                    <LogOut className="mr-2 h-4 w-4" /> Log Out
                </Button>
            </CardContent>
        </Card>
      </div>
    </UserLayout>
  );
}
