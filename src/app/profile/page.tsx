
"use client";

import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Copy, Users } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface UserProfile {
    name?: string;
    email?: string;
    mobile?: string;
    country?: string;
    id?: string;
    referralId?: string;
    totalReferrals?: number;
    referralEarnings?: string;
}

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<UserProfile>({});

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            const loggedInUser = JSON.parse(storedUser);
            // To ensure data is up-to-date (e.g., referral count), we get the latest from the full user list.
            const allUsers = JSON.parse(localStorage.getItem('next-trade-users') || '[]');
            const latestUserData = allUsers.find((u: UserProfile) => u.id === loggedInUser.id) || loggedInUser;
            setUser(latestUserData);
        } else {
             // Fallback for direct access without being logged in
            const storedUsers = localStorage.getItem('next-trade-users');
            if (storedUsers) {
                const users = JSON.parse(storedUsers);
                if (users.length > 0) {
                    setUser(users[users.length - 1]); // Default to the last registered user as a fallback
                }
            }
        }
    }, []);

    const handleSaveChanges = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle saving the updated user data to your backend/localStorage
        console.log("Saving changes for:", user);
    };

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
                                <AvatarFallback>{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h2 className="text-xl font-semibold">{user.name || "User"}</h2>
                                <p className="text-sm text-muted-foreground">{user.email || "user@example.com"}</p>
                            </div>
                        </div>
                    </div>
                    <Separator />
                    <CardContent className="p-6">
                        <form onSubmit={handleSaveChanges} className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="fullname">Full Name</Label>
                                <Input id="fullname" value={user.name || ''} onChange={(e) => setUser({...user, name: e.target.value})} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input id="email" type="email" value={user.email || ''} disabled />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contact">Contact Number</Label>
                                <Input id="contact" type="tel" value={user.mobile || ''} onChange={(e) => setUser({...user, mobile: e.target.value})} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="country">Country</Label>
                                <Input id="country" value={user.country || ''} disabled />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="userId">User ID</Label>
                                <div className="relative">
                                    <Input id="userId" value={user.id || ''} disabled className="pr-10" />
                                    <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8" onClick={() => navigator.clipboard.writeText(user.id || '')}>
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
                        <CardTitle className="flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            <span>Referral</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label htmlFor="referralId">Your Referral ID</Label>
                            <div className="relative">
                                <Input id="referralId" value={user.referralId || ""} readOnly className="pr-10 bg-muted/50" />
                                <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8" onClick={() => user.referralId && navigator.clipboard.writeText(user.referralId)}>
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-lg bg-muted/50 p-4 text-center">
                                <p className="text-2xl font-bold">{user.totalReferrals || 0}</p>
                                <p className="text-sm text-muted-foreground">Total Referrals</p>
                            </div>
                            <div className="rounded-lg bg-muted/50 p-4 text-center">
                                <p className="text-2xl font-bold">{user.referralEarnings || "$0.00"}</p>
                                <p className="text-sm text-muted-foreground">Referral Earnings</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Log Out</CardTitle>
                        <CardDescription>End your current session.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button variant="destructive" className="w-full md:w-auto" onClick={() => {
                            localStorage.removeItem('next-trade-logged-in-user');
                            router.push('/login');
                        }}>
                            <LogOut className="mr-2 h-4 w-4" /> Log Out
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </UserLayout>
    );
}
