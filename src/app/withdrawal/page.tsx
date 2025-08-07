
"use client";

import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function WithdrawalPage() {
    const { toast } = useToast();
    const [amount, setAmount] = useState("");
    const [walletAddress, setWalletAddress] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !walletAddress) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Please fill in all fields.",
            });
            return;
        }
        toast({
            title: "Withdrawal Request Submitted",
            description: `Successfully requested withdrawal of $${amount}.`,
        });
        setAmount("");
        setWalletAddress("");
    };

    return (
        <UserLayout>
            <div className="max-w-2xl mx-auto space-y-8">
                <header>
                    <h1 className="text-3xl font-bold font-headline">Withdraw Funds</h1>
                    <p className="text-muted-foreground mt-1">
                        Request a withdrawal to your saved wallet address.
                    </p>
                </header>

                <Card>
                    <CardHeader>
                        <CardTitle>Create Withdrawal Request</CardTitle>
                        <CardDescription>
                            Enter the amount you wish to withdraw and select your destination wallet.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="amount">Amount ($)</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    placeholder="Enter amount to withdraw"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    min="0"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="wallet">Select Wallet</Label>
                                <Select onValueChange={setWalletAddress} value={walletAddress}>
                                    <SelectTrigger id="wallet">
                                        <SelectValue placeholder="Select a saved wallet address" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="0x1234...abcd">USDT-BEP20: 0x1234...abcd</SelectItem>
                                        {/* This should be populated with actual saved addresses */}
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button type="submit" className="w-full">
                                Submit Withdrawal Request
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </UserLayout>
    );
}
