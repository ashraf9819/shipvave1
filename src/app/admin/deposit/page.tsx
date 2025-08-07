
"use client";

import { useEffect, useState } from 'react';
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    slip?: string;
}

interface User {
    id: string;
    name: string;
    email: string;
    password?: string;
    country?: string;
}

interface UserDeposits {
    user: User;
    deposits: DepositRequest[];
}

export default function UserDepositPage() {
    const [userDeposits, setUserDeposits] = useState<UserDeposits[]>([]);

    useEffect(() => {
        const storedDeposits = localStorage.getItem('next-trade-deposits');
        const storedUsers = localStorage.getItem('next-trade-users');
        
        const depositsData: DepositRequest[] = storedDeposits ? JSON.parse(storedDeposits) : [];
        const usersData: User[] = storedUsers ? JSON.parse(storedUsers) : [];

        const depositsByUser = depositsData.reduce((acc, deposit) => {
            if (!acc[deposit.userId]) {
                acc[deposit.userId] = [];
            }
            acc[deposit.userId].push(deposit);
            return acc;
        }, {} as Record<string, DepositRequest[]>);

        const depositsWithUserDetails = Object.keys(depositsByUser).map(userId => {
            const user = usersData.find(u => u.id === userId);
            return user ? { user, deposits: depositsByUser[userId] } : null;
        }).filter(Boolean) as UserDeposits[];
        
        setUserDeposits(depositsWithUserDetails);
    }, []);

    const handleStatusChange = (id: number, newStatus: 'Completed' | 'Rejected') => {
        const updatedUserDeposits = userDeposits.map(ud => ({
            ...ud,
            deposits: ud.deposits.map(d => 
                d.id === id ? { ...d, status: newStatus } : d
            )
        }));
        setUserDeposits(updatedUserDeposits);

        const allDeposits = updatedUserDeposits.flatMap(ud => ud.deposits);
        localStorage.setItem('next-trade-deposits', JSON.stringify(allDeposits));
    };

    const getStatusVariant = (status: DepositRequest['status']) => {
        switch (status) {
            case 'Completed': return 'default';
            case 'Pending': return 'secondary';
            case 'Rejected': return 'destructive';
            default: return 'outline';
        }
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold">User Deposit</h1>
            
            {userDeposits.length === 0 && (
                <Card>
                    <CardContent className="p-6 text-center text-muted-foreground">
                        No deposit requests found.
                    </CardContent>
                </Card>
            )}

            <div className="space-y-6">
                {userDeposits.map(({ user, deposits }) => (
                    <Card key={user.id} className="shadow-md">
                        <CardHeader>
                             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-sm items-center">
                                <div><span className="font-semibold">user : name:</span> {user.name}</div>
                                <div><span className="font-semibold">Email address:</span> {user.email}</div>
                                <div><span className="font-semibold">User ID:</span> {user.id}</div>
                                <div><span className="font-semibold">password:</span> {user.password ? '••••••••' : 'N/A'}</div>
                                <div><span className="font-semibold">country:</span> {user.country || 'N/A'}</div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                           {deposits.some(d => d.type === 'Regular') && (
                                <div>
                                    <h3 className="font-bold text-lg mb-2">Deposit</h3>
                                    {deposits.filter(d => d.type === 'Regular').map(deposit => (
                                        <div key={deposit.id} className="border-t py-4">
                                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm items-center mb-4">
                                                <div><span className="text-muted-foreground">Amount:</span><br/>{deposit.amount}</div>
                                                <div><span className="text-muted-foreground">Wallet:</span><br/>{deposit.wallet}</div>
                                                <div className="col-span-2 md:col-span-1"><span className="text-muted-foreground">Address:</span><br/>{deposit.address}</div>
                                                <div>
                                                    <span className="text-muted-foreground">Status:</span><br/>
                                                    <Badge variant={getStatusVariant(deposit.status)}>{deposit.status}</Badge>
                                                </div>
                                                <div><span className="text-muted-foreground">Request Date:</span><br/>{deposit.requestDate}</div>
                                            </div>
                                             <div className="flex items-start gap-4">
                                                <p className="text-sm font-medium text-muted-foreground">Browse Slip:</p>
                                                <Image src={deposit.slip || "https://placehold.co/150x80.png"} alt="Deposit slip" width={150} height={80} className="rounded-lg border" data-ai-hint="receipt document" />
                                            </div>
                                            {deposit.status === 'Pending' && (
                                                <div className="flex justify-end gap-2 mt-4">
                                                    <Button size="sm" variant="outline" onClick={() => handleStatusChange(deposit.id, 'Rejected')}>Reject</Button>
                                                    <Button size="sm" onClick={() => handleStatusChange(deposit.id, 'Completed')}>Approve</Button>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                           {deposits.some(d => d.type === 'Premium') && (
                                <div>
                                    <h3 className="font-bold text-lg mb-2">Premium Deposit</h3>
                                     {deposits.filter(d => d.type === 'Premium').map(deposit => (
                                        <div key={deposit.id} className="border-t py-4">
                                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm items-center mb-4">
                                                <div><span className="text-muted-foreground">Amount:</span><br/>{deposit.amount}</div>
                                                <div><span className="text-muted-foreground">Wallet:</span><br/>{deposit.wallet}</div>
                                                <div className="col-span-2 md:col-span-1"><span className="text-muted-foreground">Address:</span><br/>{deposit.address}</div>
                                                <div>
                                                    <span className="text-muted-foreground">Status:</span><br/>
                                                    <Badge variant={getStatusVariant(deposit.status)}>{deposit.status}</Badge>
                                                </div>
                                                <div><span className="text-muted-foreground">Request Date:</span><br/>{deposit.requestDate}</div>
                                            </div>
                                             <div className="flex items-start gap-4">
                                                <p className="text-sm font-medium text-muted-foreground">Browse Slip:</p>
                                                <Image src={deposit.slip || "https://placehold.co/150x80.png"} alt="Deposit slip" width={150} height={80} className="rounded-lg border" data-ai-hint="receipt document" />
                                            </div>
                                            {deposit.status === 'Pending' && (
                                                <div className="flex justify-end gap-2 mt-4">
                                                    <Button size="sm" variant="outline" onClick={() => handleStatusChange(deposit.id, 'Rejected')}>Reject</Button>
                                                    <Button size="sm" onClick={() => handleStatusChange(deposit.id, 'Completed')}>Approve</Button>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
