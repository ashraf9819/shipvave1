
"use client"

import { useState } from 'react';
import Image from "next/image";
import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, Trash2 } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from '@/hooks/use-toast';


const DepositInfo = ({ network, address }: { network: string; address: string; }) => (
    <Card className="w-full bg-card/80 backdrop-blur-sm shadow-xl rounded-3xl border-none">
        <CardContent className="pt-6 flex flex-col items-center gap-4 text-center">
            <h2 className="font-semibold text-lg">Scan QR Code({network})</h2>
            <Image src="https://placehold.co/256x256.png" alt={`${network} QR Code`} width={256} height={256} className="rounded-2xl" data-ai-hint="qr code" />
            <div className="w-full max-w-sm p-3 rounded-lg bg-muted/50">
                <p className="font-mono text-sm break-all">{address}</p>
            </div>
        </CardContent>
    </Card>
);

interface DepositRequest {
    id: number;
    amount: string;
    wallet: string;
    address: string;
    status: string;
    requestDate: string;
}

const initialDepositHistory: DepositRequest[] = [
     { id: 1, amount: '$1,000.00', wallet: 'Invest Wallet', address: '0xabcd...1234', status: 'Completed', requestDate: '2023-10-25' },
     { id: 2, amount: '$500.00', wallet: 'Invest Wallet', address: '0xefgh...5678', status: 'Pending', requestDate: '2023-10-27' },
];

export default function DepositPage() {
    const [history, setHistory] = useState(initialDepositHistory);
    const { toast } = useToast();

    const handleDeleteRequest = (id: number) => {
        setHistory(history.filter(request => request.id !== id));
        toast({
            variant: "destructive",
            title: "Request Deleted",
            description: "The deposit request has been removed.",
        });
    }


  return (
    <UserLayout>
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center md:text-left">
                 <h1 className="text-2xl md:text-4xl font-bold">
                    Deposit / <span className="text-primary">Add Fund into Invest Wallet</span>
                </h1>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                    <DepositInfo network="USDT-BEP20" address="0x342983ca91ab06a31847282e1a477d4416d0cedb" />
                </div>
                
                <Card className="w-full bg-card/80 backdrop-blur-sm shadow-xl rounded-3xl border-none">
                    <CardContent className="pt-6">
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="usdt-sent">USDT to be Send</Label>
                                <Input id="usdt-sent" placeholder="" className="h-14 rounded-2xl" />
                            </div>
                            
                            <div className="space-y-2">
                                <Label htmlFor="amount-usd">Amount($)</Label>
                                <Input id="amount-usd" type="text" placeholder="" className="h-14 rounded-2xl" />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="tx-hash">Transaction Hash</Label>
                                <Input id="tx-hash" placeholder="" className="font-code h-14 rounded-2xl" />
                            </div>
                            
                            <div className="space-y-2">
                                <Label htmlFor="payment-date">Payment Deposit Date</Label>
                                <div className="relative">
                                    <Input id="payment-date" type="text" placeholder="" className="h-14 rounded-2xl pr-10" />
                                    <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <Label htmlFor="slip">Browse Slip</Label>
                                <div className="relative">
                                    <Input id="slip" type="text" placeholder="" readOnly className="h-14 rounded-2xl cursor-pointer" onClick={() => document.getElementById('slip-file')?.click()}/>
                                    <Button type="button" variant="secondary" className="absolute right-2 top-1/2 -translate-y-1/2" onClick={() => document.getElementById('slip-file')?.click()}>
                                        Choose file
                                    </Button>
                                    <input type="file" id="slip-file" className="hidden" />
                                </div>
                            </div>
                            
                            <div className="p-4 rounded-lg bg-transparent text-xs">
                                <p className="font-bold mb-1">Payment Confirmation Notice:</p>
                                <p>Screenshots from BscScan.com and TronScan.org will not be accepted as proof of payment. Kindly upload a screenshot directly from your wallet or exchange showing the transaction details.</p>
                            </div>

                            <Button type="submit" className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold text-lg py-7 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                                Submit Deposit Request
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Deposit history</CardTitle>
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
                            {history.length > 0 ? history.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.amount}</TableCell>
                                    <TableCell>{item.wallet}</TableCell>
                                    <TableCell className="font-mono">{item.address}</TableCell>
                                    <TableCell>
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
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
                                    <TableCell colSpan={6} className="text-center text-muted-foreground">No deposit history found.</TableCell>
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

