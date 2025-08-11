
"use client";

import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { AlertTriangle, Wallet } from "lucide-react";

const MESSAGE_STORAGE_KEY = 'next-trade-rotating-messages';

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
    amountReceived?: string;
    wallet: string;
    address: string;
    status: 'Pending' | 'Completed' | 'Rejected';
    requestDate: string;
}

interface UserData {
    monthlyIncome?: string;
    oneYearIncome?: string;
    monthlyRent?: string;
    id?: string;
    name?: string;
    [key: string]: any;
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
            const allWithdrawals = JSON.parse(storedWithdrawals);
            if (storedUser) {
                const userId = JSON.parse(storedUser).id;
                setWithdrawalHistory(allWithdrawals.filter((w: WithdrawalRequest) => w.userId === userId));
            } else {
                 setWithdrawalHistory(allWithdrawals);
            }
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

        const walletKeyMap: { [key: string]: string } = {
            'Monthly Income': 'monthlyIncome',
            'One Year Income': 'oneYearIncome',
            'Monthly Rent': 'monthlyRent',
        };
        const walletKey = walletKeyMap[wallet];
        const currentBalanceStr = (userData[walletKey] as string | undefined)?.replace('$', '').replace(/,/g, '') || '0';
        const currentBalance = parseFloat(currentBalanceStr);
        const withdrawalAmount = parseFloat(amount);

        if (isNaN(withdrawalAmount) || withdrawalAmount <= 0) {
            toast({ variant: "destructive", title: "Invalid Amount", description: "Please enter a valid withdrawal amount." });
            return;
        }

        if (currentBalance < withdrawalAmount) {
            toast({ variant: "destructive", title: "Insufficient Funds", description: "The selected wallet does not have enough funds for this withdrawal." });
            return;
        }
        
        const allWithdrawals = JSON.parse(localStorage.getItem('next-trade-withdrawals') || '[]');

        const newRequest: WithdrawalRequest = {
            id: allWithdrawals.length > 0 ? Math.max(...allWithdrawals.map((w: any) => w.id)) + 1 : 1,
            userId: userData.id,
            amount: `$${amount}`,
            amountReceived: `$${receivedAmount}`,
            wallet: wallet,
            address: walletAddress,
            status: 'Pending',
            requestDate: new Date().toLocaleDateString('en-CA'),
        };
        
        const updatedHistory = [...allWithdrawals, newRequest];
        localStorage.setItem('next-trade-withdrawals', JSON.stringify(updatedHistory));
        
        // Deduct from balance
        const newBalance = currentBalance - withdrawalAmount;
        const updatedUserData = { ...userData, [walletKey]: `$${newBalance.toFixed(2)}`};
        
        setUserData(updatedUserData);
        localStorage.setItem('next-trade-logged-in-user', JSON.stringify(updatedUserData));

        // Update the main user list as well
        const allUsers = JSON.parse(localStorage.getItem('next-trade-users') || '[]');
        const userIndex = allUsers.findIndex((u: UserData) => u.id === userData.id);
        if (userIndex !== -1) {
            allUsers[userIndex] = updatedUserData;
            localStorage.setItem('next-trade-users', JSON.stringify(allUsers));
        }
        
        if(userData.id){
            setWithdrawalHistory(prev => [newRequest, ...prev]);
        }

        toast({
            title: "Withdrawal Request Submitted",
            description: `Successfully requested withdrawal of $${amount}. Your balance has been updated.`,
        });

        // Add to rotating messages
        const storedMessages = localStorage.getItem(MESSAGE_STORAGE_KEY);
        let messages = storedMessages ? JSON.parse(storedMessages) : [];
        const newMessage = {
            id: messages.length > 0 ? Math.max(...messages.map((m: any) => m.id)) + 1 : 1,
            content: `${userData.name || 'A user'} just requested a withdrawal of $${amount}.`
        };
        messages.push(newMessage);
        localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(messages));

        // Reset form fields
        setAmount("");
        setWalletAddress("");
        setWallet("");
    };

    return (
        <UserLayout>
            <div className="space-y-8">
                <header>
                    <h1 className="text-xl font-semibold text-muted-foreground">Withdrawal Fund (Crypto)</h1>
                    <p className="text-2xl md:text-3xl font-bold font-headline">Withdrawal / <span className="text-muted-foreground">Fund</span></p>
                </header>

                <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-1 space-y-8">
                        <Card className="text-center">
                            <CardHeader>
                                <CardTitle className="text-xl">Monthly Income Wallet</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl md:text-4xl font-bold">{userData.monthlyIncome || '$0.00'}</p>
                            </CardContent>
                        </Card>
                         <Card className="text-center">
                            <CardHeader>
                                <CardTitle className="text-xl">ONE YEAR INCOME Wallet</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl md:text-4xl font-bold">{userData.oneYearIncome || '$0.00'}</p>
                            </CardContent>
                        </Card>
                         <Card className="text-center">
                            <CardHeader>
                                <CardTitle className="text-xl flex items-center justify-center gap-2"><Wallet className="h-5 w-5"/>Monthly Rent Wallet</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl md:text-4xl font-bold">{userData.monthlyRent || '$0.00'}</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Withdrawal Calculator</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Amount to be withdrawal:</span>
                                    <span className="font-semibold">{parseFloat(amount || "0").toFixed(2)} USD</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Amount to be received:</span>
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
                                        <Select onValueChange={setWallet} value={wallet} required>
                                            <SelectTrigger id="wallet" className="h-12 rounded-full">
                                                <SelectValue placeholder="Select a wallet to withdraw from" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Monthly Income">Monthly Income Wallet ({userData.monthlyIncome || '$0.00'})</SelectItem>
                                                <SelectItem value="One Year Income">One Year Income Wallet ({userData.oneYearIncome || '$0.00'})</SelectItem>
                                                <SelectItem value="Monthly Rent">Monthly Rent Wallet ({userData.monthlyRent || '$0.00'})</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="wallet-address">Select Wallet Address</Label>
                                        <Select onValueChange={setWalletAddress} value={walletAddress} required>
                                            <SelectTrigger id="wallet-address" className="h-12 rounded-full">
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
                                            className="h-12 rounded-full"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            min="0"
                                            required
                                        />
                                    </div>

                                    <div className="text-sm space-y-2">
                                        <p className="font-semibold flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-yellow-500" /> Withdrawal Notice:</p>
                                        <ul className="list-disc list-inside space-y-1 text-xs pl-4 text-muted-foreground">
                                            <li>Withdrawals are processed within 24-48 hours during business days</li>
                                            <li>Please ensure your wallet address is correct as transactions cannot be reversed</li>
                                            <li>A small processing fee may be deducted from your withdrawal amount</li>
                                        </ul>
                                    </div>
                                    
                                    <Button type="submit" className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-lg py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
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
                                    <TableHead>Amount Received</TableHead>
                                    <TableHead>Wallet</TableHead>
                                    <TableHead>Address</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Request Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {withdrawalHistory.length > 0 ? withdrawalHistory.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.amount}</TableCell>
                                        <TableCell>{item.amountReceived || 'N/A'}</TableCell>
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
