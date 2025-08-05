"use client"

import { useState } from 'react';
import Image from "next/image";
import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Upload } from "lucide-react";

const DepositTab = ({ network, address }: { network: string; address: string; }) => (
    <div className="flex flex-col items-center gap-4 text-center">
        <Image src="https://placehold.co/200x200.png" alt={`${network} QR Code`} width={200} height={200} className="rounded-lg" data-ai-hint="qr code" />
        <CardDescription>Scan QR Code ({network})</CardDescription>
        <div className="w-full max-w-sm p-3 rounded-lg bg-muted">
            <p className="text-xs text-muted-foreground mb-1">Deposit Address</p>
            <div className="flex items-center gap-2">
                <p className="font-code text-sm break-all">{address}</p>
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                    <Copy className="h-4 w-4" />
                </Button>
            </div>
        </div>
    </div>
);

export default function DepositPage() {
  const [usdtAmount, setUsdtAmount] = useState(1);
  const conversionRate = 1.15;
  const dollarAmount = (usdtAmount * conversionRate).toFixed(2);

  return (
    <UserLayout>
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold font-headline">Deposit Funds</h1>

            <Tabs defaultValue="trc20" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="trc20">USDT-TRC20</TabsTrigger>
                    <TabsTrigger value="bep20">USDT-BEP20</TabsTrigger>
                </TabsList>
                <TabsContent value="trc20">
                    <Card>
                        <CardContent className="pt-6">
                            <DepositTab network="USDT-TRC20" address="Txxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="bep20">
                    <Card>
                        <CardContent className="pt-6">
                            <DepositTab network="USDT-BEP20" address="0xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy" />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
            
            <Card>
                <CardHeader>
                    <CardTitle>Submit Deposit Details</CardTitle>
                    <CardDescription>Fill out the form below after making a deposit.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="usdt-sent">USDT to be Sent (1 - 1,000,000)</Label>
                                <Input id="usdt-sent" type="number" min="1" max="1000000" value={usdtAmount} onChange={(e) => setUsdtAmount(Number(e.target.value))} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="amount-usd">Amount ($)</Label>
                                <Input id="amount-usd" type="text" value={dollarAmount} readOnly className="bg-muted" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="tx-hash">Transaction Hash</Label>
                            <Input id="tx-hash" placeholder="Enter transaction hash" className="font-code" />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="payment-date">Payment Deposit Date</Label>
                            <Input id="payment-date" type="date" />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="slip">Browse Slip</Label>
                            <Input id="slip" type="file" />
                        </div>
                        
                        <div className="p-4 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 text-sm">
                            <h4 className="font-bold mb-1">Payment Confirmation Notice:</h4>
                            <p>Screenshots from BscScan.com and TronScan.org will not be accepted as proof of payment. Kindly upload a screenshot directly from your wallet or exchange showing the transaction details.</p>
                        </div>

                        <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white font-bold">
                            Submit Deposit Request
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    </UserLayout>
  );
}
