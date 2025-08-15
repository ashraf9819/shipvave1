
"use client";

import { useEffect, useState } from 'react';
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from "@/components/ui/table";
import { Search, Mic, Trash2, Eye, EyeOff } from "lucide-react";
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface AuthUser {
    id: string;
    name: string;
    email: string;
    mobile: string;
    password?: string;
    investWallet?: string;
    investAmount?: string;
    investWalletPremium?: string;
    country?: string;
    monthlyIncome?: string;
    totalIncome?: string;
    subscription?: string;
    oneYearIncome?: string;
    bonusSubscription?: string;
    referralId?: string;
    referralEarnings?: string;
    avatarUrl?: string;
}

const initialAuthUsers: AuthUser[] = [
    { id: "SIP47483847", name: "John Doe", email: "john.doe@example.com", mobile: "+1234567890", password: "Password123!", investWallet: "$5,000", investWalletPremium: "$1,000" },
    { id: "SIP83746592", name: "Jane Smith", email: "jane.smith@example.com", mobile: "+1987654321", password: "Password456!", investWallet: "$12,300", investWalletPremium: "$2,500" },
    { id: "SIP92837465", name: "Sam Wilson", email: "sam.wilson@example.com", mobile: "+44123456789", password: "Password789!", investWallet: "$8,750", investWalletPremium: "$500" },
    { id: "SIP10928374", name: "Alice Johnson", email: "alice.j@example.com", mobile: "+61987654321", password: "Passwordabc!", investWallet: "$25,000", investWalletPremium: "$10,000" },
    { id: "SIP58473625", name: "Raj Patel", email: "raj.patel@example.com", mobile: "+919876543210", password: "Passworddef!", investWallet: "$2,100", investWalletPremium: "$0" },
];

const getAvatarStorageKey = (userId: string) => `avatar-for-user-${userId}`;

export default function UserAuthenticationPage() {
    const [authUsers, setAuthUsers] = useState<AuthUser[]>([]);
    const [filteredUsers, setFilteredUsers] = useState<AuthUser[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
    const { toast } = useToast();

    useEffect(() => {
        const storedUsers = localStorage.getItem('next-trade-users');
        let usersData: AuthUser[] = [];
        if (storedUsers) {
            usersData = JSON.parse(storedUsers);
        } else {
            usersData = initialAuthUsers;
            localStorage.setItem('next-trade-users', JSON.stringify(initialAuthUsers));
        }
        
        const usersWithAvatars = usersData.map(user => {
            const avatarUrl = localStorage.getItem(getAvatarStorageKey(user.id));
            return { ...user, avatarUrl: avatarUrl || undefined };
        });

        setAuthUsers(usersWithAvatars);
    }, []);

    useEffect(() => {
        const lowercasedQuery = searchQuery.toLowerCase();
        const filtered = authUsers.filter(user =>
            user.name.toLowerCase().includes(lowercasedQuery) ||
            user.id.toLowerCase().includes(lowercasedQuery)
        );
        setFilteredUsers(filtered);
    }, [searchQuery, authUsers]);

    const handleDeleteUser = (userId: string) => {
        const updatedUsers = authUsers.filter(user => user.id !== userId);
        setAuthUsers(updatedUsers);
        localStorage.setItem('next-trade-users', JSON.stringify(updatedUsers.map(({avatarUrl, ...user}) => user))); // Don't save avatarUrl in users list
        localStorage.removeItem(getAvatarStorageKey(userId));
        toast({
            variant: "destructive",
            title: "User Deleted",
            description: "The user has been permanently removed.",
        });
    };

    const togglePasswordVisibility = (userId: string) => {
        setVisiblePasswords(prev => ({ ...prev, [userId]: !prev[userId] }));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <h1 className="text-2xl font-semibold">User Authentication</h1>
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="Search by name or user ID..." 
                        className="h-12 rounded-full bg-background pl-10 pr-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Mic className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-x-auto">
                {filteredUsers.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[50px]">#</TableHead>
                                <TableHead>User ID</TableHead>
                                <TableHead>user : name</TableHead>
                                <TableHead>password:</TableHead>
                                <TableHead>Email address:</TableHead>
                                <TableHead>mobile number</TableHead>
                                <TableHead>Invest wallet amount</TableHead>
                                <TableHead>Premium Wallet</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredUsers.map((user, index) => (
                                <TableRow key={user.id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell className="font-mono text-xs">{user.id}</TableCell>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-9 w-9">
                                                <AvatarImage src={user.avatarUrl} alt={user.name} />
                                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            {user.name}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <span className="min-w-[80px]">
                                                {visiblePasswords[user.id] ? (user.password || 'N/A') : '••••••••'}
                                            </span>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => togglePasswordVisibility(user.id)}>
                                                {visiblePasswords[user.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                            </Button>
                                        </div>
                                    </TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.mobile}</TableCell>
                                    <TableCell>{user.investWallet || "$0.00"}</TableCell>
                                    <TableCell>{user.investWalletPremium || "$0.00"}</TableCell>
                                    <TableCell className="text-right">
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        This action cannot be undone. This will permanently delete the user
                                                        and remove their data from our servers.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDeleteUser(user.id)}>
                                                        Delete
                                                    </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {filteredUsers.length < 10 && [...Array(10 - filteredUsers.length)].map((_, index) => (
                                <TableRow key={`empty-${index}`} className="h-[69px]">
                                    <TableCell>{filteredUsers.length + index + 1}</TableCell>
                                    <TableCell>&nbsp;</TableCell>
                                    <TableCell>&nbsp;</TableCell>
                                    <TableCell>&nbsp;</TableCell>
                                    <TableCell>&nbsp;</TableCell>
                                    <TableCell>&nbsp;</TableCell>
                                    <TableCell>&nbsp;</TableCell>
                                    <TableCell>&nbsp;</TableCell>
                                    <TableCell>&nbsp;</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <Card>
                        <CardContent className="p-6 text-center text-muted-foreground">
                            {searchQuery ? `No users found for "${searchQuery}".` : "No users to display."}
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
