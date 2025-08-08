
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, Users, ArrowRightLeft } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface User {
    id: string;
    name: string;
    email: string;
    mobile: string;
    password?: string;
    investWallet?: string;
    monthlyIncome?: string;
    totalIncome?: string;
    subscription?: string;
    investWalletPremium?: string;
    oneYearIncome?: string;
    bonusSubscription?: string;
    referralId?: string;
    totalReferrals?: number;
    referredBy?: string; // ID of the user who referred this user
}

interface Transfer {
    id: number;
    fromUserId: string;
    toUserId: string;
    amount: string;
    wallet: string;
    status: 'Completed' | 'Failed';
    requestDate: string;
    type: 'Regular' | 'Premium';
}

interface UserData extends User {
    transfersMade: Transfer[];
    referredUsers: User[];
}


export default function UserDataPage() {
    const [userData, setUserData] = useState<UserData[]>([]);
    const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const allUsers: User[] = JSON.parse(localStorage.getItem('next-trade-users') || '[]');
        const allRegularTransfers: Transfer[] = JSON.parse(localStorage.getItem('next-trade-transfers') || '[]');
        const allPremiumTransfers: Transfer[] = JSON.parse(localStorage.getItem('next-trade-premium-transfers') || '[]');
        const allTransfers = [...allRegularTransfers, ...allPremiumTransfers];

        const usersWithDetails = allUsers.map(user => {
            const transfersMade = allTransfers.filter(t => t.fromUserId === user.id);
            const referredUsers = allUsers.filter(u => u.referredBy === user.referralId);

            return {
                ...user,
                transfersMade,
                referredUsers
            };
        });

        setUserData(usersWithDetails);
    }, []);

    const togglePasswordVisibility = (userId: string) => {
        setVisiblePasswords(prev => ({ ...prev, [userId]: !prev[userId] }));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold">User Data Overview</h1>

            {userData.length === 0 && (
                <Card>
                    <CardContent className="p-6 text-center text-muted-foreground">
                        No user data found.
                    </CardContent>
                </Card>
            )}

            <div className="space-y-6">
                {userData.map((user) => (
                    <Card key={user.id} className="shadow-md">
                        <CardHeader>
                            <CardTitle>{user.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Basic Info */}
                            <div className="space-y-2">
                                <h3 className="font-semibold">Basic Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm p-4 border rounded-lg">
                                    <div><span className="font-medium text-muted-foreground">User ID:</span> {user.id}</div>
                                    <div><span className="font-medium text-muted-foreground">Email:</span> {user.email}</div>
                                    <div><span className="font-medium text-muted-foreground">Phone:</span> {user.mobile}</div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-muted-foreground">Password:</span>
                                        <span>{visiblePasswords[user.id] ? user.password : '••••••••'}</span>
                                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => togglePasswordVisibility(user.id)}>
                                            {visiblePasswords[user.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            
                            <Separator />

                            {/* Financial Info */}
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-semibold">Expense This Month</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm p-4 border rounded-lg">
                                        <div><span className="font-medium text-muted-foreground">Invest Wallet:</span> {user.investWallet || '$0.00'}</div>
                                        <div><span className="font-medium text-muted-foreground">Monthly Income:</span> {user.monthlyIncome || '$0.00'}</div>
                                        <div><span className="font-medium text-muted-foreground">Total Income:</span> {user.totalIncome || '$0.00'}</div>
                                        <div><span className="font-medium text-muted-foreground">Subscription:</span> {user.subscription || '$0.00'}</div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold">Bonus Plan</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm p-4 border rounded-lg">
                                        <div><span className="font-medium text-muted-foreground">Invest Wallet Premium:</span> {user.investWalletPremium || '$0.00'}</div>
                                        <div><span className="font-medium text-muted-foreground">One Year Income:</span> {user.oneYearIncome || '$0.00'}</div>
                                        <div><span className="font-medium text-muted-foreground">Bonus Subscription:</span> {user.bonusSubscription || '$0.00'}</div>
                                    </div>
                                </div>
                            </div>

                            <Separator />
                            
                            {/* Transfer Data */}
                            <div className="space-y-2">
                                <h3 className="font-semibold flex items-center gap-2"><ArrowRightLeft className="h-4 w-4" /> Transfers Made</h3>
                                {user.transfersMade.length > 0 ? (
                                    <div className="border rounded-lg overflow-hidden">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>To User ID</TableHead>
                                                    <TableHead>Amount</TableHead>
                                                    <TableHead>Wallet</TableHead>
                                                    <TableHead>Date</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {user.transfersMade.map(transfer => (
                                                    <TableRow key={transfer.id}>
                                                        <TableCell className="font-mono text-xs">{transfer.toUserId}</TableCell>
                                                        <TableCell>{transfer.amount}</TableCell>
                                                        <TableCell>{transfer.wallet}</TableCell>
                                                        <TableCell>{transfer.requestDate}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground p-4 border rounded-lg">This user has not made any transfers.</p>
                                )}
                            </div>
                            
                            <Separator />
                            
                            {/* Referral Data */}
                            <div className="space-y-2">
                                 <h3 className="font-semibold flex items-center gap-2"><Users className="h-4 w-4" /> Referral Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm p-4 border rounded-lg">
                                    <div><span className="font-medium text-muted-foreground">Referral ID:</span> {user.referralId}</div>
                                    <div><span className="font-medium text-muted-foreground">Total Referrals:</span> {user.referredUsers.length}</div>
                                </div>
                                {user.referredUsers.length > 0 && (
                                    <div>
                                        <h4 className="font-medium mt-2 mb-1">Referred Users:</h4>
                                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                            {user.referredUsers.map(referredUser => (
                                                <li key={referredUser.id}>{referredUser.name} ({referredUser.id})</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>

                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
