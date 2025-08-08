
"use client";

import { useState, useEffect } from 'react';
import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { ArrowRightLeft, User, Wallet, DollarSign } from "lucide-react";

interface TransferRequest {
    id: number;
    fromUserId: string;
    toUserId: string;
    amount: string;
    wallet: string;
    status: 'Completed' | 'Failed';
    requestDate: string;
}

interface UserData {
    id?: string;
    monthlyIncome?: string;
    oneYearIncome?: string;
}

export default function TransferPage() {
    const { toast } = useToast();
    const [amount, setAmount] = useState("");
    const [wallet, setWallet] = useState("");
    const [recipientId, setRecipientId] = useState("");
    const [currentUser, setCurrentUser] = useState<UserData | null>(null);
    const [transferHistory, setTransferHistory] = useState<TransferRequest[]>([]);

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }

        const allTransfers: TransferRequest[] = JSON.parse(localStorage.getItem('next-trade-transfers') || '[]');
        if (storedUser) {
            const userId = JSON.parse(storedUser).id;
            setTransferHistory(allTransfers.filter(t => t.fromUserId === userId));
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !wallet || !recipientId || !currentUser?.id) {
            toast({
                variant: "destructive",
                title: "Incomplete Form",
                description: "Please fill out all fields.",
            });
            return;
        }

        const allTransfers: TransferRequest[] = JSON.parse(localStorage.getItem('next-trade-transfers') || '[]');
        
        const newRequest: TransferRequest = {
            id: allTransfers.length > 0 ? Math.max(...allTransfers.map(req => req.id)) + 1 : 1,
            fromUserId: currentUser.id,
            toUserId: recipientId,
            amount: `$${amount}`,
            wallet: wallet,
            status: 'Completed', // Simplified for now
            requestDate: new Date().toLocaleDateString('en-CA'),
        };

        const updatedTransfers = [...allTransfers, newRequest];
        localStorage.setItem('next-trade-transfers', JSON.stringify(updatedTransfers));
        setTransferHistory(prev => [newRequest, ...prev]);

        toast({
            title: "Transfer Successful",
            description: `Successfully transferred $${amount} to ${recipientId}.`,
        });

        // Reset form
        setAmount("");
        setWallet("");
        setRecipientId("");
    };

    return (
        <UserLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <header>
                    <h1 className="text-3xl font-bold font-headline flex items-center gap-3">
                        <ArrowRightLeft className="text-primary" />
                        Fund Transfer
                    </h1>
                    <p className="text-muted-foreground mt-1">Transfer funds to another user's wallet.</p>
                </header>

                <Card>
                    <CardHeader>
                        <CardTitle>Transfer Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="wallet" className="flex items-center gap-2"><Wallet size={16}/>Select Wallet</Label>
                                    <Select onValueChange={setWallet} value={wallet} required>
                                        <SelectTrigger id="wallet" className="h-12 rounded-lg">
                                            <SelectValue placeholder="Select wallet to transfer from" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Monthly Income">Monthly Income ({currentUser?.monthlyIncome || '$0.00'})</SelectItem>
                                            <SelectItem value="One Year Income">One Year Income ({currentUser?.oneYearIncome || '$0.00'})</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="recipientId" className="flex items-center gap-2"><User size={16}/>Recipient User ID</Label>
                                    <Input
                                        id="recipientId"
                                        placeholder="Enter recipient's User ID"
                                        className="h-12 rounded-lg"
                                        value={recipientId}
                                        onChange={(e) => setRecipientId(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="amount" className="flex items-center gap-2"><DollarSign size={16}/>Amount to Transfer</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    placeholder="Enter amount"
                                    className="h-12 rounded-lg"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    min="1"
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                                Submit Transfer
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Transfer History</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Recipient ID</TableHead>
                                    <TableHead>From Wallet</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transferHistory.length > 0 ? transferHistory.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.amount}</TableCell>
                                        <TableCell className="font-mono text-xs">{item.toUserId}</TableCell>
                                        <TableCell>{item.wallet}</TableCell>
                                        <TableCell>
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {item.status}
                                            </span>
                                        </TableCell>
                                        <TableCell>{item.requestDate}</TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center text-muted-foreground">No transfer history found.</TableCell>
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
