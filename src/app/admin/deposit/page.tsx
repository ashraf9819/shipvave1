
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface DepositRequest {
    id: number;
    userId: string;
    amount: string;
    wallet: string;
    address: string;
    status: 'Pending' | 'Completed' | 'Rejected';
    requestDate: string;
    type: 'Regular' | 'Premium';
}

interface User {
    id: string;
    name: string;
    email: string;
    password?: string;
    country?: string;
}

interface DepositDetails extends DepositRequest {
    user: User | null;
}

export default function UserDepositPage() {
    const [deposits, setDeposits] = useState<DepositDetails[]>([]);

    useEffect(() => {
        const storedDeposits = localStorage.getItem('next-trade-deposits');
        const storedUsers = localStorage.getItem('next-trade-users');
        
        const deposits: DepositRequest[] = storedDeposits ? JSON.parse(storedDeposits) : [];
        const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

        const depositsWithUserDetails = deposits.map(deposit => ({
            ...deposit,
            user: users.find(u => u.id === deposit.userId) || null
        }));

        setDeposits(depositsWithUserDetails);
    }, []);

    const handleStatusChange = (id: number, newStatus: 'Completed' | 'Rejected') => {
        const updatedDeposits = deposits.map(d => {
            if (d.id === id) {
                return { ...d, status: newStatus };
            }
            return d;
        });

        const rawDeposits = updatedDeposits.map(({ user, ...rest }) => rest);
        localStorage.setItem('next-trade-deposits', JSON.stringify(rawDeposits));
        setDeposits(updatedDeposits);
    };


    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold">User Deposits</h1>
            
            {deposits.length === 0 && (
                <Card>
                    <CardContent className="p-6 text-center text-muted-foreground">
                        No deposit requests found.
                    </CardContent>
                </Card>
            )}

            <div className="space-y-4">
                {deposits.map((deposit) => (
                    <Card key={deposit.id} className="shadow-sm">
                        <CardContent className="p-6">
                            {deposit.user ? (
                                <>
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-sm mb-4">
                                        <div><span className="font-semibold">user : name:</span> {deposit.user.name}</div>
                                        <div><span className="font-semibold">Email address:</span> {deposit.user.email}</div>
                                        <div><span className="font-semibold">User ID:</span> {deposit.user.id}</div>
                                        <div><span className="font-semibold">password:</span> {deposit.user.password ? '••••••••' : 'N/A'}</div>
                                        <div><span className="font-semibold">country:</span> {deposit.user.country || 'N/A'}</div>
                                    </div>
                                    <hr className="my-4" />
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm items-center">
                                       <div><span className="text-muted-foreground">Amount:</span><br/>{deposit.amount}</div>
                                       <div>
                                            <span className="text-muted-foreground">Type:</span><br/>
                                            <Badge variant={deposit.type === 'Premium' ? 'default' : 'secondary'}>
                                                {deposit.type}
                                            </Badge>
                                       </div>
                                       <div className="col-span-2 md:col-span-1"><span className="text-muted-foreground">Address:</span><br/>{deposit.address}</div>
                                       <div>
                                            <span className="text-muted-foreground">Status:</span><br/>
                                            <Badge variant={deposit.status === 'Completed' ? 'default' : deposit.status === 'Pending' ? 'secondary' : 'destructive'}>
                                                {deposit.status}
                                            </Badge>
                                       </div>
                                       <div><span className="text-muted-foreground">Request Date:</span><br/>{deposit.requestDate}</div>
                                    </div>
                                     {deposit.status === 'Pending' && (
                                        <div className="flex justify-end gap-2 mt-4">
                                            <Button size="sm" variant="outline" onClick={() => handleStatusChange(deposit.id, 'Rejected')}>Reject</Button>
                                            <Button size="sm" onClick={() => handleStatusChange(deposit.id, 'Completed')}>Approve</Button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <p className="text-muted-foreground">User data not found for this deposit.</p>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
