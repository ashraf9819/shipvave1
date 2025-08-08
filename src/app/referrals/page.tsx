
"use client";

import { useEffect, useState } from "react";
import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface User {
    id: string;
    name: string;
    email: string;
    mobile: string;
    referralId?: string;
    referredBy?: string;
}

interface ReferredUser {
    id: string;
    name: string;
    email: string;
    mobile: string;
}

export default function ReferralsPage() {
    const [referredUsers, setReferredUsers] = useState<ReferredUser[]>([]);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            const loggedInUser: User = JSON.parse(storedUser);
            setCurrentUser(loggedInUser);

            if (loggedInUser.referralId) {
                const allUsers: User[] = JSON.parse(localStorage.getItem('next-trade-users') || '[]');
                const foundReferrals = allUsers.filter(u => u.referredBy === loggedInUser.referralId);
                setReferredUsers(foundReferrals);
            }
        }
    }, []);

    const copyReferralLink = () => {
        if (currentUser?.referralId) {
            const link = `${window.location.origin}/signup?ref=${currentUser.referralId}`;
            navigator.clipboard.writeText(link);
            toast({
                title: "Link Copied!",
                description: "Your referral link has been copied to your clipboard.",
            });
        }
    };
    
    return (
        <UserLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <header>
                    <h1 className="text-3xl font-bold font-headline flex items-center gap-3">
                        <Users className="text-primary" />
                        My Referrals
                    </h1>
                    <p className="text-muted-foreground mt-1">Track the users who have joined using your referral code.</p>
                </header>

                <Card>
                    <CardHeader>
                        <CardTitle>Your Referral Link</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-muted/50 rounded-lg">
                        <p className="text-sm font-mono bg-background p-3 rounded-md flex-grow break-all">
                            {currentUser?.referralId ? `${window.location.origin}/signup?ref=${currentUser.referralId}` : "No referral ID found."}
                        </p>
                        <Button onClick={copyReferralLink} disabled={!currentUser?.referralId}>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy Link
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Referred Users ({referredUsers.length})</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Contact Number</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {referredUsers.length > 0 ? (
                                    referredUsers.map((user, index) => (
                                        <TableRow key={user.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell className="font-medium">{user.name}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>{user.mobile}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center text-muted-foreground">
                                            You haven't referred any users yet.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </UserLayout>
    );
}
