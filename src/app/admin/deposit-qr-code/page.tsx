
"use client";

import { useState, useEffect } from 'react';
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';
import { Upload } from 'lucide-react';

const DEPOSIT_SETTINGS_KEY = 'next-trade-deposit-settings';

interface DepositSettings {
    qrCodeUrl: string;
    bep20Address: string;
}

export default function DepositQrCodePage() {
    const { toast } = useToast();
    const [settings, setSettings] = useState<DepositSettings>({
        qrCodeUrl: 'https://storage.googleapis.com/studioprompt-hosting-apps-pub/qr-code-new.png',
        bep20Address: '0x342983ca91ab06a31847282e1a477d4416d0cedb',
    });
    const [newQrCodeFile, setNewQrCodeFile] = useState<File | null>(null);
    const [qrPreview, setQrPreview] = useState<string>(settings.qrCodeUrl);

    useEffect(() => {
        const storedSettings = localStorage.getItem(DEPOSIT_SETTINGS_KEY);
        if (storedSettings) {
            const parsedSettings = JSON.parse(storedSettings);
            setSettings(parsedSettings);
            setQrPreview(parsedSettings.qrCodeUrl);
        } else {
             localStorage.setItem(DEPOSIT_SETTINGS_KEY, JSON.stringify(settings));
        }
    }, []);

    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSettings(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setNewQrCodeFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setQrPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveChanges = () => {
        let updatedSettings = { ...settings };

        if (newQrCodeFile) {
            // In a real app, you would upload this file to a service like Firebase Storage
            // and get back a URL. For this demo, we'll use the local data URL.
            updatedSettings.qrCodeUrl = qrPreview;
        }

        localStorage.setItem(DEPOSIT_SETTINGS_KEY, JSON.stringify(updatedSettings));
        setSettings(updatedSettings);

        toast({
            title: 'Settings Saved',
            description: 'The deposit QR code and addresses have been updated.',
        });
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold">Deposit QR Code & Addresses</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Manage Deposit Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex flex-col items-center md:items-start md:flex-row gap-8">
                        <div className="flex flex-col items-center gap-4">
                            <Label>Current QR Code</Label>
                            <Image
                                src={qrPreview}
                                alt="USDT-BEP20 QR Code"
                                width={200}
                                height={200}
                                className="rounded-lg border-2 border-muted"
                                data-ai-hint="qr code"
                            />
                            <Button asChild variant="outline">
                                <label className="cursor-pointer">
                                    <Upload className="mr-2 h-4 w-4" />
                                    Change QR Code
                                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                </label>
                            </Button>
                        </div>
                        <div className="space-y-4 w-full max-w-md">
                            <div className="space-y-2">
                                <Label htmlFor="bep20Address">USDT-BEP20 Address</Label>
                                <Input
                                    id="bep20Address"
                                    name="bep20Address"
                                    value={settings.bep20Address}
                                    onChange={handleAddressChange}
                                    className="font-mono"
                                />
                            </div>
                            {/* You can add more addresses here if needed, e.g., TRC20, ERC20 */}
                        </div>
                    </div>
                    <div className="flex justify-end pt-4">
                        <Button onClick={handleSaveChanges}>Save Changes</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
