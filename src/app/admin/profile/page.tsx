
"use client";

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Upload } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const ADMIN_PROFILE_KEY = 'next-trade-admin-profile';

interface AdminProfile {
    email: string;
    avatarUrl: string;
}

export default function AdminProfilePage() {
    const { toast } = useToast();
    const [profile, setProfile] = useState<AdminProfile>({
        email: 'adilashraf@gmail.com',
        avatarUrl: '',
    });
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const storedProfile = localStorage.getItem(ADMIN_PROFILE_KEY);
        if (storedProfile) {
            setProfile(JSON.parse(storedProfile));
        } else {
            localStorage.setItem(ADMIN_PROFILE_KEY, JSON.stringify(profile));
        }
    }, []);

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const newAvatarUrl = reader.result as string;
                const updatedProfile = { ...profile, avatarUrl: newAvatarUrl };
                
                setProfile(updatedProfile);
                localStorage.setItem(ADMIN_PROFILE_KEY, JSON.stringify(updatedProfile));

                toast({
                    title: "Avatar Updated",
                    description: "Your profile picture has been changed.",
                });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-muted/40">
            <div className="w-full max-w-2xl">
                <div className="mb-4">
                    <Button asChild variant="outline">
                        <Link href="/admin/dashboard">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
                        </Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Admin Profile</CardTitle>
                        <CardDescription>Manage your admin profile settings.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-6">
                             <div className="relative group">
                                <Avatar className="h-24 w-24 border-2 border-muted transition-transform duration-300 ease-in-out group-hover:scale-110">
                                    <AvatarImage src={profile.avatarUrl} alt="Admin Avatar" />
                                    <AvatarFallback>A</AvatarFallback>
                                </Avatar>
                                <button
                                    onClick={handleAvatarClick}
                                    className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Upload className="h-8 w-8 text-white" />
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </div>
                             <div className="space-y-1">
                                <h3 className="text-xl font-bold">Admin</h3>
                                <p className="text-muted-foreground">{profile.email}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input id="email" value={profile.email} disabled />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="password">Change Password</Label>
                                <Input id="password" type="password" placeholder="Enter new password" />
                            </div>
                            <div className="flex justify-end">
                                <Button onClick={() => toast({ title: "Note", description: "This feature is for demonstration only."})}>Save Changes</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

    