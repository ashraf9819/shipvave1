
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
import { AlertTriangle, Trash2 } from "lucide-react";

interface WalletAddress {
    id: number;
    walletType: string;
    address: string;
    createdAt: string;
}

interface WithdrawalRequest {
    id: number;
    amount: string;
    wallet: string;
    address: string;
    status: string;
    requestDate: string;
}

interface UserData {
    monthlyIncome?: string;
    oneYearIncome?: string;
}

const initialAddresses: WalletAddress[] = [
    { id: 1, walletType: 'USDT-BEP20', address: '0x1234...abcd', createdAt: new Date().toLocaleString() },
];

const initialWithdrawalHistory: WithdrawalRequest[] = [
    { id: 1, amount: '$1,000.00', wallet: 'Monthly Income', address: '0x1234...abcd', status: 'Completed', requestDate: '2023-10-26' },
    { id: 2, amount: '$500.00', wallet: 'Monthly Income', address: '0x5678...efgh', status: 'Pending', requestDate: '2023-10-28' },
];

export default function WithdrawalPage() {
    const { toast } = useToast();
    const [amount, setAmount] = useState("");
    const [wallet, setWallet] = useState("");
    const [walletAddress, setWalletAddress] = useState("");
    const [savedAddresses, setSavedAddresses] = useState<WalletAddress[]>(initialAddresses);
    const [userData, setUserData] = useState<UserData>({});
    const [withdrawalHistory, setWithdrawalHistory] = useState(initialWithdrawalHistory);

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            setUserData(JSON.parse(storedUser));
        }
    }, []);

    const receivedAmount = (parseFloat(amount) * 0.98 || 0).toFixed(2); // Assuming 2% fee

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !walletAddress || !wallet) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Please fill in all fields.",
            });
            return;
        }
        
        const newRequest: WithdrawalRequest = {
            id: withdrawalHistory.length > 0 ? Math.max(...withdrawalHistory.map(w => w.id)) + 1 : 1,
            amount: `$${parseFloat(amount).toFixed(2)}`,
            wallet: wallet,
            address: walletAddress,
            status: 'Pending',
            requestDate: new Date().toLocaleDateString('en-CA'),
        };

        setWithdrawalHistory(prevHistory => [newRequest, ...prevHistory]);

        toast({
            title: "Withdrawal Request Submitted",
            description: `Successfully requested withdrawal of $${amount}.`,
        });

        // Reset form fields
        setAmount("");
        setWalletAddress("");
        setWallet("");
    };
    
    const handleDeleteRequest = (id: number) => {
        setWithdrawalHistory(withdrawalHistory.filter(request => request.id !== id));
        toast({
            variant: "destructive",
            title: "Request Deleted",
            description: "The withdrawal request has been removed.",
        });
    }

    return (
        <UserLayout>
            <div className="space-y-8">
                <header>
                    <h1 className="text-3xl font-bold font-headline">Withdrawal / <span className="text-muted-foreground">Fund</span></h1>
                </header>

                <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-1 space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Monthly Income Wallet</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-4xl font-bold">{userData.monthlyIncome || '$0.00'}</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">ONE YEAR INCOME Wallet</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-4xl font-bold">{userData.oneYearIncome || '$0.00'}</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Withdrawal Calculator</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Amount to be withdrawal :</span>
                                    <span className="font-semibold">{parseFloat(amount || "0").toFixed(2)} USD</span>
                                </div>
                                <div className="flex justify-between items-center">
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
                                        <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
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
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Wallet</TableHead>
                                    <TableHead>Address</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Request Date</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {withdrawalHistory.length > 0 ? withdrawalHistory.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.amount}</TableCell>
                                        <TableCell>{item.wallet}</TableCell>
                                        <TableCell className="font-mono">{item.address}</TableCell>
                                        <TableCell>
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Completed' ? 'bg-green-100 text-green-800' : item.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                                                {item.status}
                                            </span>
                                        </TableCell>
                                        <TableCell>{item.requestDate}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDeleteRequest(item.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center text-muted-foreground">No withdrawal history found.</TableCell>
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
