
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from '@/hooks/use-toast';
import { Send, ArrowLeft } from 'lucide-react';

export default function SendEmailPage() {
    const { toast } = useToast();
    const [recipient, setRecipient] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [isSending, setIsSending] = useState(false);

    const handleSendEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSending(true);

        if (!recipient || !subject || !message) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Please fill out all fields.",
            });
            setIsSending(false);
            return;
        }
        
        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    to: recipient,
                    subject: subject,
                    body: message,
                    type: 'custom'
                })
            });

            if(response.ok) {
                toast({
                    title: "Email Sent",
                    description: `An email has been sent to ${recipient}.`,
                });
                // Reset form
                setRecipient('');
                setSubject('');
                setMessage('');
            } else {
                const errorData = await response.json();
                toast({
                    variant: "destructive",
                    title: "Failed to Send Email",
                    description: errorData.error || "An unknown error occurred.",
                });
            }
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Failed to Send Email",
                description: "Could not connect to the email service. Please check your connection and try again.",
            });
        } finally {
            setIsSending(false);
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
                        <CardTitle>Send Email</CardTitle>
                        <CardDescription>Compose and send an email to any recipient.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSendEmail} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="recipient">Recipient Email</Label>
                                <Input
                                    id="recipient"
                                    type="email"
                                    placeholder="user@example.com"
                                    value={recipient}
                                    onChange={(e) => setRecipient(e.target.value)}
                                    required
                                    disabled={isSending}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="subject">Subject</Label>
                                <Input
                                    id="subject"
                                    placeholder="Your email subject"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    required
                                    disabled={isSending}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <Textarea
                                    id="message"
                                    placeholder="Write your message here..."
                                    rows={8}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                    disabled={isSending}
                                />
                            </div>
                            <div className="flex justify-end">
                                <Button type="submit" disabled={isSending}>
                                    <Send className="mr-2 h-4 w-4" /> 
                                    {isSending ? 'Sending...' : 'Send Email'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

