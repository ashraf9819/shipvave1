
"use client";

import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { AlertTriangle } from "lucide-react";

interface WalletAddress {
    id: number;
    walletType: string;
    address: string;
    createdAt: string;
}

interface WithdrawalRequest {
    id: number;
    userId: string;
    amount: string;
    wallet: string;
    address: string;
    status: 'Pending' | 'Completed' | 'Rejected';
    requestDate: string;
}

interface UserData {
    monthlyIncome?: string;
    oneYearIncome?: string;
    id?: string;
}

const initialAddresses: WalletAddress[] = [
    { id: 1, walletType: 'USDT-BEP20', address: '0x1234...abcd', createdAt: new Date().toLocaleString() },
];


export default function WithdrawalPage() {
    const { toast } = useToast();
    const [amount, setAmount] = useState("");
    const [wallet, setWallet] = useState("");
    const [walletAddress, setWalletAddress] = useState("");
    const [savedAddresses, setSavedAddresses] = useState<WalletAddress[]>(initialAddresses);
    const [userData, setUserData] = useState<UserData>({});
    const [withdrawalHistory, setWithdrawalHistory] = useState<WithdrawalRequest[]>([]);

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            setUserData(JSON.parse(storedUser));
        }
        
        const storedWithdrawals = localStorage.getItem('next-trade-withdrawals');
        if (storedWithdrawals) {
            setWithdrawalHistory(JSON.parse(storedWithdrawals));
        }
    }, []);

    const receivedAmount = (parseFloat(amount) * 0.98 || 0).toFixed(2); // Assuming 2% fee

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !walletAddress || !wallet || !userData.id) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Please fill in all fields and ensure you are logged in.",
            });
            return;
        }
        
        const allWithdrawals = JSON.parse(localStorage.getItem('next-trade-withdrawals') || '[]');

        const newRequest: WithdrawalRequest = {
            id: allWithdrawals.length > 0 ? Math.max(...allWithdrawals.map((w: any) => w.id)) + 1 : 1,
            userId: userData.id,
            amount: `$${receivedAmount}`,
            wallet: wallet,
            address: walletAddress,
            status: 'Pending',
            requestDate: new Date().toLocaleDateString('en-CA'),
        };

        const updatedHistory = [...allWithdrawals, newRequest];
        localStorage.setItem('next-trade-withdrawals', JSON.stringify(updatedHistory));
        setWithdrawalHistory(updatedHistory);

        toast({
            title: "Withdrawal Request Submitted",
            description: `Successfully requested withdrawal of $${amount}.`,
        });

        // Reset form fields
        setAmount("");
        setWalletAddress("");
        setWallet("");
    };

    const userWithdrawalHistory = withdrawalHistory.filter(w => w.userId === userData.id);

    return (
        <UserLayout>
            <div className="space-y-8">
                <header>
                    <h1 className="text-2xl md:text-3xl font-bold font-headline">Withdrawal / <span className="text-muted-foreground">Fund</span></h1>
                </header>

                <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-1 space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Monthly Income Wallet</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl md:text-4xl font-bold">{userData.monthlyIncome || '$0.00'}</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">ONE YEAR INCOME Wallet</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl md:text-4xl font-bold">{userData.oneYearIncome || '$0.00'}</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Withdrawal Calculator</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Amount to be withdrawal :</span>
                                    <span className="font-semibold">{parseFloat(amount || "0").toFixed(2)} USD</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Amount to be received :</span>
                                    <span className="font-semibold">{receivedAmount} USD</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Withdrawal Fund in USDT</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="wallet">Select Wallet</Label>
                                        <Select onValueChange={setWallet} value={wallet}>
                                            <SelectTrigger id="wallet">
                                                <SelectValue placeholder="Monthly Income / one year Income" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Monthly Income">Monthly Income Wallet</SelectItem>
                                                <SelectItem value="One Year Income">One Year Income Wallet</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="wallet-address">Select Wallet Address</Label>
                                        <Select onValueChange={setWalletAddress} value={walletAddress}>
                                            <SelectTrigger id="wallet-address">
                                                <SelectValue placeholder="Select Address" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {savedAddresses.map(addr => (
                                                     <SelectItem key={addr.id} value={addr.address}>{addr.walletType}: {addr.address}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="amount">Amount to be Withdraw</Label>
                                        <Input
                                            id="amount"
                                            type="number"
                                            placeholder="Enter amount"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            min="0"
                                            required
                                        />
                                    </div>

                                    <div className="bg-yellow-100/50 border border-yellow-200/60 text-yellow-800 p-4 rounded-lg text-sm flex gap-3">
                                        <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 shrink-0" />
                                        <div>
                                            <p className="font-semibold mb-2">Withdrawal Notice:</p>
                                            <ul className="list-disc list-inside space-y-1 text-xs">
                                                <li>Withdrawals are processed within 24-48 hours during business days</li>
                                                <li>Please ensure your wallet address is correct as transactions cannot be reversed</li>
                                                <li>A small processing fee may be deducted from your withdrawal amount</li>
                                            </ul>
                                        </div>
                                    </div>
                                    
                                    <Button type="submit" className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-lg py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                                        Submit Withdrawal Request
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Withdrawal History</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Wallet</TableHead>
                                    <TableHead>Address</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Request Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {userWithdrawalHistory.length > 0 ? userWithdrawalHistory.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.amount}</TableCell>
                                        <TableCell>{item.wallet}</TableCell>
                                        <TableCell className="font-mono text-xs break-all">{item.address}</TableCell>
                                        <TableCell>
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Completed' ? 'bg-green-100 text-green-800' : item.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                                                {item.status}
                                            </span>
                                        </TableCell>
                                        <TableCell>{item.requestDate}</TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center text-muted-foreground">No withdrawal history found.</TableCell>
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
