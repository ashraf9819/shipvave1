
"use client";

import { useState } from 'react';
import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface WalletAddress {
    id: number;
    walletType: string;
    address: string;
    createdAt: string;
}

const initialAddresses: WalletAddress[] = [
    { id: 1, walletType: 'USDT-BEP20', address: '0x1234...abcd', createdAt: new Date().toLocaleString() },
];

export default function WalletPage() {
  const { toast } = useToast();
  const [addresses, setAddresses] = useState(initialAddresses);
  
  const handleAddAddress = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newAddress = {
      id: addresses.length + 2,
      walletType: formData.get('walletType') as string,
      address: formData.get('address') as string,
      createdAt: new Date().toLocaleString(),
    };
    setAddresses([...addresses, newAddress]);
    toast({ title: "Success", description: "New wallet address added." });
    e.currentTarget.reset();
  };

  const handleDeleteAddress = (id: number) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
    toast({ title: "Success", description: "Wallet address removed.", variant: "destructive" });
  }

  return (
    <UserLayout>
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold font-headline">Wallet Address</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Add New USDT.BEP20 Address to Receive Profits</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleAddAddress} className="flex flex-col md:flex-row items-end gap-4">
                        <div className="space-y-2 w-full md:w-auto md:flex-1">
                            <Label htmlFor="walletType">Select Wallet</Label>
                            <Select name="walletType" required>
                                <SelectTrigger id="walletType">
                                    <SelectValue placeholder="Select a wallet" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="USDT-BEP20">USDT-BEP20</SelectItem>
                                    <SelectItem value="USDT-TRC20">USDT-TRC20</SelectItem>
                                    <SelectItem value="USDT-ERC20">USDT-ERC20</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2 flex-1 w-full">
                            <Label htmlFor="address">Address</Label>
                            <Input id="address" name="address" placeholder="Enter Wallet Address" required className="font-code" />
                        </div>
                        <Button type="submit" className="bg-accent hover:bg-accent/90 text-white font-bold w-full md:w-auto">Add</Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Saved Addresses</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Wallet</TableHead>
                                <TableHead>Address</TableHead>
                                <TableHead>Created At</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {addresses.map((addr) => (
                                <TableRow key={addr.id}>
                                    <TableCell>{addr.walletType}</TableCell>
                                    <TableCell className="font-code text-xs break-all">{addr.address}</TableCell>
                                    <TableCell>{addr.createdAt}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => navigator.clipboard.writeText(addr.address)}>
                                            <Copy className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleDeleteAddress(addr.id)} className="text-destructive hover:text-destructive">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    </UserLayout>
  );
}
