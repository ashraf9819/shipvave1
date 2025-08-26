
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Copy } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const WALLET_ADDRESS_STORAGE_KEY = 'next-trade-wallet-addresses';
const USERS_STORAGE_KEY = 'next-trade-users';

interface User {
    id: string;
    name: string;
    email: string;
}

interface WalletAddress {
    id: number;
    userId: string;
    walletType: string;
    address: string;
    createdAt: string;
    user?: User;
}

export default function AdminWalletAddressPage() {
    const [allAddresses, setAllAddresses] = useState<WalletAddress[]>([]);
    const [filteredAddresses, setFilteredAddresses] = useState<WalletAddress[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const { toast } = useToast();

    useEffect(() => {
        const storedAddresses: WalletAddress[] = JSON.parse(localStorage.getItem(WALLET_ADDRESS_STORAGE_KEY) || '[]');
        const allUsers: User[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
        
        const addressesWithUserDetails = storedAddresses.map(address => {
            const user = allUsers.find(u => u.id === address.userId);
            return { ...address, user: user || { id: address.userId, name: 'Unknown', email: 'N/A' } };
        });

        setAllAddresses(addressesWithUserDetails);
        setFilteredAddresses(addressesWithUserDetails);
    }, []);

    useEffect(() => {
        const lowercasedQuery = searchQuery.toLowerCase();
        const filtered = allAddresses.filter(address =>
            address.user?.name.toLowerCase().includes(lowercasedQuery) ||
            address.user?.email.toLowerCase().includes(lowercasedQuery) ||
            address.userId.toLowerCase().includes(lowercasedQuery) ||
            address.address.toLowerCase().includes(lowercasedQuery)
        );
        setFilteredAddresses(filtered);
    }, [searchQuery, allAddresses]);
    
    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: "Copied!",
            description: "The address has been copied to your clipboard.",
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <h1 className="text-2xl font-semibold">User Wallet Addresses</h1>
                 <div className="relative w-full max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="Search by user, email, or address..." 
                        className="h-12 rounded-full bg-background pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>
             {filteredAddresses.length > 0 ? (
                <Card>
                    <CardHeader>
                        <CardTitle>All Saved Addresses</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User</TableHead>
                                    <TableHead>User ID</TableHead>
                                    <TableHead>Wallet Type</TableHead>
                                    <TableHead>Address</TableHead>
                                    <TableHead>Created At</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredAddresses.map((address) => (
                                    <TableRow key={address.id}>
                                        <TableCell>
                                            <div className="font-medium">{address.user?.name}</div>
                                            <div className="text-xs text-muted-foreground">{address.user?.email}</div>
                                        </TableCell>
                                        <TableCell className="font-mono text-xs">{address.userId}</TableCell>
                                        <TableCell>{address.walletType}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <span className="font-mono text-xs break-all">{address.address}</span>
                                                <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0" onClick={() => handleCopy(address.address)}>
                                                    <Copy className="h-3 w-3" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-xs text-muted-foreground">{address.createdAt}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardContent className="p-6 text-center text-muted-foreground">
                        {searchQuery ? `No addresses found for "${searchQuery}".` : "No wallet addresses have been saved by users yet."}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}

    