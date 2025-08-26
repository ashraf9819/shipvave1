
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
import { ArrowRightLeft, User, Wallet, DollarSign, Rocket, Mail, KeyRound, ClipboardPaste } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MESSAGE_STORAGE_KEY = 'next-trade-rotating-messages';

interface TransferRequest {
    id: number;
    fromUserId: string;
    toUserId: string;
    amount: string;
    wallet: string;
    status: 'Completed' | 'Failed';
    requestDate: string;
    type: 'Regular' | 'Premium';
}

interface UserData {
    id?: string;
    name?: string;
    mobile?: string;
    email?: string;
    monthlyIncome?: string;
    oneYearIncome?: string;
    investWallet?: string;
    investWalletPremium?: string;
    [key: string]: any; 
}

const TransferForm = ({ type, currentUser, onTransferSuccess }: { type: 'Regular' | 'Premium', currentUser: UserData | null, onTransferSuccess: (newRequest: TransferRequest) => void }) => {
    const { toast } = useToast();
    const [amount, setAmount] = useState("");
    const [wallet, setWallet] = useState("");
    const [recipientId, setRecipientId] = useState("");
    const [recipientName, setRecipientName] = useState("");
    const [otp, setOtp] = useState("");
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [isOtpVerified, setIsOtpVerified] = useState(false);
    const [isSendingOtp, setIsSendingOtp] = useState(false);

    useEffect(() => {
        if (recipientId && recipientId.length > 3) {
            const allUsers: UserData[] = JSON.parse(localStorage.getItem('next-trade-users') || '[]');
            const foundUser = allUsers.find(u => u.id === recipientId);
            if (foundUser) {
                setRecipientName(foundUser.name || "Unknown User");
            } else {
                setRecipientName("User not found");
            }
        } else {
            setRecipientName("");
        }
    }, [recipientId]);

    useEffect(() => {
        if(otp.length === 6 && otp === generatedOtp) {
            setIsOtpVerified(true);
            toast({
                title: "OTP Verified",
                description: "You can now submit your transfer request."
            })
        } else {
            setIsOtpVerified(false);
        }
    }, [otp, generatedOtp, toast]);
    
    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            setRecipientId(text);
            toast({
                title: "Pasted!",
                description: "Recipient ID pasted from clipboard.",
            });
        } catch (err) {
            toast({
                variant: "destructive",
                title: "Failed to paste",
                description: "Could not read from clipboard. Please check your browser permissions.",
            });
        }
    };

    const handleSendOtp = async () => {
        if (!currentUser || !currentUser.email) {
            toast({ variant: 'destructive', title: 'Error', description: 'User email not found.' });
            return;
        }

        setIsSendingOtp(true);
        const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(newOtp);

        const emailBody = `Welcome, ${currentUser.name || 'User'} (${currentUser.id})!
Your One Time Password is ${newOtp}. Please DO NOT share your OTP with anyone to not Loose any of your Fund ever.
We will never ask you for any of your password.

Thanks,
ShipVave Team`;

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    to: currentUser.email,
                    subject: 'One Time password - ShipVave',
                    body: emailBody,
                }),
            });

            if (response.ok) {
                toast({
                    title: "OTP Sent",
                    description: `An OTP has been sent to your email.`,
                });
                setOtpSent(true);
            } else {
                const errorData = await response.json();
                toast({
                    variant: "destructive",
                    title: "Failed to Send OTP",
                    description: errorData.error || "An unknown error occurred.",
                });
            }
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Failed to Send OTP",
                description: "Could not connect to the email service.",
            });
        } finally {
            setIsSendingOtp(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!isOtpVerified) {
             toast({
                variant: "destructive",
                title: "Error",
                description: "Please verify the OTP before submitting.",
            });
            return;
        }

        if (!amount || !wallet || !recipientId || !currentUser?.id) {
            toast({
                variant: "destructive",
                title: "Incomplete Form",
                description: "Please fill out all fields.",
            });
            return;
        }

        if (recipientName === "User not found") {
             toast({
                variant: "destructive",
                title: "Invalid Recipient",
                description: "Please enter a valid User ID.",
            });
            return;
        }
        
        const storageKey = type === 'Regular' ? 'next-trade-transfers' : 'next-trade-premium-transfers';
        const allTransfers: TransferRequest[] = JSON.parse(localStorage.getItem(storageKey) || '[]');
        
        const newRequest: TransferRequest = {
            id: allTransfers.length > 0 ? Math.max(...allTransfers.map(req => req.id)) + 1 : 1,
            fromUserId: currentUser.id,
            toUserId: recipientId,
            amount: `$${amount}`,
            wallet: wallet,
            status: 'Completed', // Simplified for now
            requestDate: new Date().toLocaleDateString('en-CA'),
            type: type
        };

        const updatedTransfers = [...allTransfers, newRequest];
        localStorage.setItem(storageKey, JSON.stringify(updatedTransfers));
        
        onTransferSuccess(newRequest);

        toast({
            title: "Transfer Successful",
            description: `Successfully transferred $${amount} to ${recipientId}.`,
        });

        // Add to rotating messages
        const storedMessages = localStorage.getItem(MESSAGE_STORAGE_KEY);
        let messages = storedMessages ? JSON.parse(storedMessages) : [];
        const newMessage = {
            id: messages.length > 0 ? Math.max(...messages.map((m: any) => m.id)) + 1 : 1,
            content: `${currentUser.name || 'A user'} just transferred $${amount} to another user.`
        };
        messages.push(newMessage);
        localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(messages));

        // Reset form
        setAmount("");
        setWallet("");
        setRecipientId("");
        setRecipientName("");
        setOtp("");
        setGeneratedOtp("");
        setOtpSent(false);
        setIsOtpVerified(false);
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor={`wallet-${type}`} className="flex items-center gap-2"><Wallet size={16}/>Select Wallet</Label>
                    <Select onValueChange={setWallet} value={wallet} required>
                        <SelectTrigger id={`wallet-${type}`} className="h-12 rounded-lg">
                            <SelectValue placeholder="Select wallet to transfer from" />
                        </SelectTrigger>
                        <SelectContent>
                            {type === 'Regular' ? (
                                <>
                                    <SelectItem value="Monthly Income">Monthly Income ({currentUser?.monthlyIncome || '$0.00'})</SelectItem>
                                    <SelectItem value="Yearly Income">Yearly Income ({currentUser?.oneYearIncome || '$0.00'})</SelectItem>
                                </>
                            ) : (
                                <>
                                    <SelectItem value="Monthly Income">Monthly Income ({currentUser?.monthlyIncome || '$0.00'})</SelectItem>
                                    <SelectItem value="Invest Wallet">Invest Wallet ({currentUser?.investWallet || '$0.00'})</SelectItem>
                                </>
                            )}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`recipientId-${type}`} className="flex items-center gap-2"><User size={16}/>Recipient User ID</Label>
                    <div className="relative">
                        <Input
                            id={`recipientId-${type}`}
                            placeholder="Enter recipient's User ID"
                            className="h-12 rounded-lg pr-12"
                            value={recipientId}
                            onChange={(e) => setRecipientId(e.target.value)}
                            required
                        />
                        <Button type="button" variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground" onClick={handlePaste}>
                            <ClipboardPaste className="h-5 w-5" />
                        </Button>
                    </div>
                    {recipientName && (
                        <p className={`text-sm mt-2 px-2 ${recipientName === 'User not found' ? 'text-destructive' : 'text-muted-foreground'}`}>
                            {recipientName}
                        </p>
                    )}
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor={`amount-${type}`} className="flex items-center gap-2"><DollarSign size={16}/>Amount to Transfer</Label>
                <Input
                    id={`amount-${type}`}
                    type="number"
                    placeholder="Enter amount"
                    className="h-12 rounded-lg"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="1"
                    required
                />
            </div>
             <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="flex gap-2">
                    <div className="relative flex-grow">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input id="email" value={currentUser?.email || ''} disabled className="h-12 rounded-lg pl-12" />
                    </div>
                    <Button type="button" onClick={handleSendOtp} disabled={otpSent || isSendingOtp} className="h-12 rounded-lg">
                        {isSendingOtp ? "Sending..." : otpSent ? "OTP Sent" : "Send OTP"}
                    </Button>
                </div>
            </div>

            {otpSent && (
            <div className="space-y-2">
                <Label htmlFor={`otp-${type}`}>Enter OTP</Label>
                <div className="relative">
                        <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                        id={`otp-${type}`}
                        type="text"
                        placeholder="Enter 6-digit OTP"
                        maxLength={6}
                        className="h-12 rounded-lg pl-12"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                    />
                </div>
            </div>
            )}
            <div className="flex justify-center">
                <Button type="submit" disabled={!isOtpVerified}>
                    Submit {type} Transfer
                </Button>
            </div>
        </form>
    )
}

const HistoryTable = ({ history }: { history: TransferRequest[] }) => (
    <div className="overflow-x-auto">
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
                {history.length > 0 ? history.map((item) => (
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
    </div>
);


export default function TransferPage() {
    const [currentUser, setCurrentUser] = useState<UserData | null>(null);
    const [regularHistory, setRegularHistory] = useState<TransferRequest[]>([]);
    const [premiumHistory, setPremiumHistory] = useState<TransferRequest[]>([]);
    const { toast } = useToast();

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            setCurrentUser(userData);

            const allRegularTransfers: TransferRequest[] = JSON.parse(localStorage.getItem('next-trade-transfers') || '[]');
            setRegularHistory(allRegularTransfers.filter(t => t.fromUserId === userData.id));

            const allPremiumTransfers: TransferRequest[] = JSON.parse(localStorage.getItem('next-trade-premium-transfers') || '[]');
            setPremiumHistory(allPremiumTransfers.filter(t => t.fromUserId === userData.id));
        }
    }, []);
    
    const handleTransferSuccess = (newRequest: TransferRequest) => {
        if(newRequest.type === 'Regular') {
            setRegularHistory(prev => [newRequest, ...prev]);
        } else {
            setPremiumHistory(prev => [newRequest, ...prev]);
        }

        let updatedSender = null;

        // Update sender's balance
        if (currentUser) {
            const walletKeyMap: { [key: string]: string } = {
                'Monthly Income': 'monthlyIncome',
                'Yearly Income': 'oneYearIncome',
                'Invest Wallet': 'investWallet',
                'Premium Wallet': 'investWalletPremium',
            };
            const walletKey = walletKeyMap[newRequest.wallet];
            if (walletKey) {
                 const currentBalanceStr = (currentUser[walletKey] as string | undefined)?.replace('$', '').replace(/,/g, '') || '0';
                 const currentBalance = parseFloat(currentBalanceStr);
                 const transferAmount = parseFloat(newRequest.amount.replace('$', '').replace(/,/g, ''));

                 if (!isNaN(currentBalance) && !isNaN(transferAmount) && currentBalance >= transferAmount) {
                     const newBalance = currentBalance - transferAmount;
                     updatedSender = { ...currentUser, [walletKey]: `$${newBalance.toFixed(2)}` };
                     setCurrentUser(updatedSender);
                     localStorage.setItem('next-trade-logged-in-user', JSON.stringify(updatedSender));
                 } else {
                    toast({
                        variant: 'destructive',
                        title: 'Transfer Failed',
                        description: 'Insufficient funds.'
                    });
                    // Revert local state change if transfer fails
                    if(newRequest.type === 'Regular') {
                        setRegularHistory(prev => prev.filter(t => t.id !== newRequest.id));
                    } else {
                        setPremiumHistory(prev => prev.filter(t => t.id !== newRequest.id));
                    }
                    return; // Stop execution
                 }
            }
        }
        
        // Update recipient's balance
        const allUsers: UserData[] = JSON.parse(localStorage.getItem('next-trade-users') || '[]');
        const recipientIndex = allUsers.findIndex(u => u.id === newRequest.toUserId);

        if (recipientIndex === -1) {
            toast({
                variant: 'destructive',
                title: 'Recipient Not Found',
                description: `User with ID ${newRequest.toUserId} does not exist.`
            });
            // Revert sender's balance change.
            if(updatedSender && currentUser) {
                setCurrentUser(currentUser);
                localStorage.setItem('next-trade-logged-in-user', JSON.stringify(currentUser));
            }
            return;
        }
        
        const transferAmount = parseFloat(newRequest.amount.replace('$', '').replace(/,/g, ''));
        const recipient = allUsers[recipientIndex];

        // Regular transfers go to 'Invest Wallet', Premium to 'Premium Wallet'
        const recipientWalletKey = newRequest.type === 'Premium' ? 'investWalletPremium' : 'investWallet';

        const currentRecipientBalanceStr = (recipient[recipientWalletKey] as string | undefined)?.replace('$', '').replace(/,/g, '') || '0';
        const currentRecipientBalance = parseFloat(currentRecipientBalanceStr);

        if (!isNaN(transferAmount) && !isNaN(currentRecipientBalance)) {
            const newRecipientBalance = currentRecipientBalance + transferAmount;
            allUsers[recipientIndex][recipientWalletKey] = `$${newRecipientBalance.toFixed(2)}`;
        }

        // Also update the sender's data in the main user list
        if (updatedSender) {
            const senderIndex = allUsers.findIndex(u => u.id === updatedSender.id);
            if(senderIndex !== -1) {
                allUsers[senderIndex] = updatedSender;
            }
        }
        
        localStorage.setItem('next-trade-users', JSON.stringify(allUsers));
    }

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

                <Tabs defaultValue="regular" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="regular">
                            <ArrowRightLeft className="mr-2 h-4 w-4" /> Fund Transfer
                        </TabsTrigger>
                        <TabsTrigger value="premium">
                            <Rocket className="mr-2 h-4 w-4" /> Premium Transfer
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="regular">
                        <Card>
                            <CardHeader>
                                <CardTitle>Transfer Details</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <TransferForm type="Regular" currentUser={currentUser} onTransferSuccess={handleTransferSuccess} />
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="premium">
                        <Card>
                            <CardHeader>
                                <CardTitle>Transfer Fund to Premium Wallet</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <TransferForm type="Premium" currentUser={currentUser} onTransferSuccess={handleTransferSuccess} />
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>


                <Card>
                    <CardHeader>
                        <CardTitle>Transfer History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="regular-history" className="w-full">
                             <TabsList className="grid w-full grid-cols-2 mb-4">
                                <TabsTrigger value="regular-history">Regular History</TabsTrigger>
                                <TabsTrigger value="premium-history">Premium History</TabsTrigger>
                            </TabsList>
                             <TabsContent value="regular-history">
                                <HistoryTable history={regularHistory} />
                            </TabsContent>
                            <TabsContent value="premium-history">
                                <HistoryTable history={premiumHistory} />
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            </div>
        </UserLayout>
    );
}

    