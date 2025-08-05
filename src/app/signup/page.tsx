
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Logo } from "@/components/logo";
import { Captcha } from "@/components/captcha";
import { countries } from "@/lib/countries";
import React from "react";

export default function SignupPage() {
  const router = useRouter();

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullname = formData.get('fullname') as string;
    const email = formData.get('email') as string;
    const contact = formData.get('contact') as string;
    const password = formData.get('password') as string;
    
    const newUser = {
      id: new Date().getTime().toString(),
      name: fullname,
      email: email,
      mobile: contact,
      password: "••••••••", // For security, don't store plain password
      investAmount: "$0.00"
    };

    const storedUsers = localStorage.getItem('next-trade-users');
    const users = storedUsers ? JSON.parse(storedUsers) : [];
    
    users.push(newUser);
    
    localStorage.setItem('next-trade-users', JSON.stringify(users));

    router.push('/dashboard');
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Logo className="justify-center mb-8" />
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline">Create Account</CardTitle>
            <CardDescription>Join NexTrade Portal today!</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullname">Full Name</Label>
                <Input id="fullname" name="fullname" placeholder="John Doe" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Select name="country" required>
                  <SelectTrigger id="country">
                    <SelectValue placeholder="Select your country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.value} value={country.value}>
                        {country.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number</Label>
                <Input id="contact" name="contact" type="tel" placeholder="+1 234 567 890" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" name="email" type="email" placeholder="you@example.com" required />
                <p className="text-xs text-muted-foreground">Please enter the correct email address. This cannot be changed later.</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input id="confirm-password" type="password" required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="referral">Referral ID (Optional)</Label>
                <Input id="referral" placeholder="Enter referral ID" />
              </div>

              <Captcha />

              <div className="flex items-center space-x-2">
                <Checkbox id="terms" required />
                <Label htmlFor="terms" className="text-sm font-normal">
                  I agree with the website's <Link href="/terms" className="font-semibold text-primary hover:underline">Terms and Conditions</Link>
                </Label>
              </div>

              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white font-bold">
                REGISTER NOW
              </Button>
            </form>
          </CardContent>
          <div className="p-6 pt-0 flex justify-center">
            <p className="text-sm text-muted-foreground">
              Already a member?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}
