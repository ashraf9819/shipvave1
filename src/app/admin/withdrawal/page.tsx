
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface WithdrawalRequest {
    id: number;
    userId: string;
    amount: string;
    wallet: string;
    address: string;
    status: 'Pending' | 'Completed' | 'Rejected';
    requestDate: string;
}

interface User {
    id: string;
    name: string;
    email: string;
    password?: string;
    country?: string;
}

interface WithdrawalDetails extends WithdrawalRequest {
    user: User | null;
}

export default function UserWithdrawalPage() {
    const [withdrawals, setWithdrawals] = useState<WithdrawalDetails[]>([]);

    useEffect(() => {
        const storedWithdrawals = localStorage.getItem('next-trade-withdrawals');
        const storedUsers = localStorage.getItem('next-trade-users');
        
        const withdrawals: WithdrawalRequest[] = storedWithdrawals ? JSON.parse(storedWithdrawals) : [];
        const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

        const withdrawalsWithUserDetails = withdrawals.map(withdrawal => ({
            ...withdrawal,
            user: users.find(u => u.id === withdrawal.userId) || null
        }));

        setWithdrawals(withdrawalsWithUserDetails);
    }, []);

    const handleStatusChange = (id: number, newStatus: 'Completed' | 'Rejected') => {
        const updatedWithdrawals = withdrawals.map(w => {
            if (w.id === id) {
                return { ...w, status: newStatus };
            }
            return w;
        });

        const rawWithdrawals = updatedWithdrawals.map(({ user, ...rest }) => rest);
        localStorage.setItem('next-trade-withdrawals', JSON.stringify(rawWithdrawals));
        setWithdrawals(updatedWithdrawals);
    };


    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold">User Withdrawal</h1>
            
            {withdrawals.length === 0 && (
                <Card>
                    <CardContent className="p-6 text-center text-muted-foreground">
                        No withdrawal requests found.
                    </CardContent>
                </Card>
            )}

            <div className="space-y-4">
                {withdrawals.map((withdrawal) => (
                    <Card key={withdrawal.id} className="shadow-sm">
                        <CardContent className="p-6">
                            {withdrawal.user ? (
                                <>
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-sm mb-4">
                                        <div><span className="font-semibold">user : name:</span> {withdrawal.user.name}</div>
                                        <div><span className="font-semibold">Email address:</span> {withdrawal.user.email}</div>
                                        <div><span className="font-semibold">User ID:</span> {withdrawal.user.id}</div>
                                        <div><span className="font-semibold">password:</span> {withdrawal.user.password ? '••••••••' : 'N/A'}</div>
                                        <div><span className="font-semibold">country:</span> {withdrawal.user.country || 'N/A'}</div>
                                    </div>
                                    <hr className="my-4" />
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm items-center">
                                       <div><span className="text-muted-foreground">Amount:</span><br/>{withdrawal.amount}</div>
                                       <div><span className="text-muted-foreground">Wallet:</span><br/>{withdrawal.wallet}</div>
                                       <div className="col-span-2 md:col-span-1"><span className="text-muted-foreground">Address:</span><br/>{withdrawal.address}</div>
                                       <div>
                                            <span className="text-muted-foreground">Status:</span><br/>
                                            <Badge variant={withdrawal.status === 'Completed' ? 'default' : withdrawal.status === 'Pending' ? 'secondary' : 'destructive'}>
                                                {withdrawal.status}
                                            </Badge>
                                       </div>
                                       <div><span className="text-muted-foreground">Request Date:</span><br/>{withdrawal.requestDate}</div>
                                    </div>
                                     {withdrawal.status === 'Pending' && (
                                        <div className="flex justify-end gap-2 mt-4">
                                            <Button size="sm" variant="outline" onClick={() => handleStatusChange(withdrawal.id, 'Rejected')}>Reject</Button>
                                            <Button size="sm" onClick={() => handleStatusChange(withdrawal.id, 'Completed')}>Approve</Button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <p className="text-muted-foreground">User data not found for this withdrawal.</p>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
