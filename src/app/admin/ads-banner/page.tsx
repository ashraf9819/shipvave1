
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from '@/hooks/use-toast';
import { Megaphone, Trash2, PlusCircle, Timer } from 'lucide-react';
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
} from "@/components/ui/alert-dialog";
import { Label } from '@/components/ui/label';

const MESSAGE_STORAGE_KEY = 'next-trade-rotating-messages';
const BANNER_SETTINGS_KEY = 'next-trade-banner-settings';

interface Message {
    id: number;
    content: string;
}

interface BannerSettings {
    interval: number; // in seconds
}

export default function AdsBannerPage() {
    const { toast } = useToast();
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [settings, setSettings] = useState<BannerSettings>({ interval: 600 }); // Default 10 minutes

    useEffect(() => {
        try {
            const storedMessages = localStorage.getItem(MESSAGE_STORAGE_KEY);
            if (storedMessages) {
                setMessages(JSON.parse(storedMessages));
            }
            const storedSettings = localStorage.getItem(BANNER_SETTINGS_KEY);
            if(storedSettings) {
                setSettings(JSON.parse(storedSettings));
            }
        } catch (error) {
            console.error("Failed to parse from localStorage", error);
            setMessages([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleAddMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Message content cannot be empty.',
            });
            return;
        }

        const newId = messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1;
        const messageToAdd: Message = {
            id: newId,
            content: newMessage.trim(),
        };

        const updatedMessages = [...messages, messageToAdd];
        setMessages(updatedMessages);
        localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(updatedMessages));
        setNewMessage('');
        toast({
            title: 'Message Added',
            description: 'The new message has been added to the banner.',
        });
    };

    const handleDeleteMessage = (messageId: number) => {
        const updatedMessages = messages.filter(m => m.id !== messageId);
        setMessages(updatedMessages);
        localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(updatedMessages));
        toast({
            variant: 'destructive',
            title: 'Message Deleted',
            description: 'The message has been removed from the banner.',
        });
    };
    
    const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSettings({ interval: Number(value) });
    };

    const handleSaveSettings = () => {
        localStorage.setItem(BANNER_SETTINGS_KEY, JSON.stringify(settings));
        toast({
            title: 'Settings Saved',
            description: `Financial messages will now rotate every ${settings.interval} seconds.`,
        });
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold flex items-center gap-2">
                <Megaphone /> Ads Banner Management
            </h1>

            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Add a New Message</CardTitle>
                        <CardDescription>This message will be added to the rotation on the user dashboard.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleAddMessage} className="flex items-center gap-4">
                            <Input
                                placeholder="Enter new message..."
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                className="h-12 flex-grow"
                            />
                            <Button type="submit" size="lg">
                                <PlusCircle className="mr-2 h-5 w-5" /> Add
                            </Button>
                        </form>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Banner Settings</CardTitle>
                        <CardDescription>Configure the behavior of the ads banner. This applies to financial notifications (deposit, withdrawal, transfer).</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end gap-4">
                            <div className="flex-grow space-y-2">
                                <Label htmlFor="interval" className="flex items-center gap-2"><Timer className="h-4 w-4" /> Rotation Interval (seconds)</Label>
                                <Input
                                    id="interval"
                                    type="number"
                                    value={settings.interval}
                                    onChange={handleSettingsChange}
                                    min="5"
                                    className="h-12"
                                />
                            </div>
                            <Button onClick={handleSaveSettings} size="lg">Save</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>


            <Card>
                <CardHeader>
                    <CardTitle>Current Messages</CardTitle>
                    <CardDescription>These are the messages currently rotating on the banner.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p className="text-muted-foreground">Loading messages...</p>
                    ) : messages.length > 0 ? (
                        <div className="space-y-3">
                            {messages.map((message) => (
                                <div key={message.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                    <p className="text-sm">{message.content}</p>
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
                                                    This action cannot be undone. This will permanently delete the message from the ads banner.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDeleteMessage(message.id)}>
                                                    Delete
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">
                            No messages have been added to the banner yet.
                        </p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
