
"use client";

import { UserLayout } from "@/components/user-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LifeBuoy, Mail, Send } from "lucide-react";

export default function SupportPage() {
    return (
        <UserLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <header>
                    <h1 className="text-3xl font-bold font-headline flex items-center gap-3">
                        <LifeBuoy className="text-primary" />
                        Support Center
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Have questions or need help? Reach out to us.
                    </p>
                </header>

                <Card>
                    <CardHeader>
                        <CardTitle>Contact Us</CardTitle>
                        <CardDescription>
                            Fill out the form below and our support team will get back to you as soon as possible.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="Enter your full name" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" type="email" placeholder="Enter your email" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="subject">Subject</Label>
                                <Input id="subject" placeholder="What is your question about?" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <Textarea id="message" placeholder="Please describe your issue in detail..." rows={6} />
                            </div>
                            <div className="flex justify-end">
                                <Button type="submit">
                                    <Send className="mr-2 h-4 w-4" />
                                    Send Message
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Our Contact Information</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center gap-4 text-muted-foreground">
                        <Mail className="h-5 w-5" />
                        <span>support@shipvave.com</span>
                    </CardContent>
                </Card>
            </div>
        </UserLayout>
    );
}
