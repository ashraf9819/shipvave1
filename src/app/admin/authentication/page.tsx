
"use client";

import { useEffect, useState } from 'react';
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow } from "@/components/ui/table";
import { Search, Mic } from "lucide-react";

const initialAuthUsers = [
    { id: "1", name: "John Doe", email: "john.doe@example.com", mobile: "+1234567890", password: "••••••••", investAmount: "$5,000" },
    { id: "2", name: "Jane Smith", email: "jane.smith@example.com", mobile: "+1987654321", password: "••••••••", investAmount: "$12,300" },
    { id: "3", name: "Sam Wilson", email: "sam.wilson@example.com", mobile: "+44123456789", password: "••••••••", investAmount: "$8,750" },
    { id: "4", name: "Alice Johnson", email: "alice.j@example.com", mobile: "+61987654321", password: "••••••••", investAmount: "$25,000" },
    { id: "5", name: "Raj Patel", email: "raj.patel@example.com", mobile: "+919876543210", password: "••••••••", investAmount: "$2,100" },
];

export default function UserAuthenticationPage() {
    const [authUsers, setAuthUsers] = useState(initialAuthUsers);

    useEffect(() => {
        const storedUsers = localStorage.getItem('next-trade-users');
        if (storedUsers) {
            setAuthUsers(JSON.parse(storedUsers));
        } else {
            localStorage.setItem('next-trade-users', JSON.stringify(initialAuthUsers));
        }
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">User Authentication</h1>
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search..." className="h-12 rounded-full bg-background pl-10 pr-10" />
                    <Mic className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]">#</TableHead>
                            <TableHead>user : name</TableHead>
                            <TableHead>Email address:</TableHead>
                            <TableHead>mobile number</TableHead>
                            <TableHead>password:</TableHead>
                            <TableHead>Invest wallet amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {authUsers.map((user, index) => (
                            <TableRow key={user.id}>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell className="font-medium">{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{user.mobile}</TableCell>
                                <TableCell>{user.password}</TableCell>
                                <TableCell>{user.investAmount || "$0.00"}</TableCell>
                            </TableRow>
                        ))}
                         {authUsers.length < 10 && [...Array(10 - authUsers.length)].map((_, index) => (
                            <TableRow key={`empty-${index}`}>
                                <TableCell>{authUsers.length + index + 1}</TableCell>
                                <TableCell>&nbsp;</TableCell>
                                <TableCell>&nbsp;</TableCell>
                                <TableCell>&nbsp;</TableCell>
                                <TableCell>&nbsp;</TableCell>
                                <TableCell>&nbsp;</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
