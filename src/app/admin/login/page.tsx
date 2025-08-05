"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import React from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

// Simplified Captcha for styling purposes
const Captcha = () => {
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label htmlFor="captcha-input">Captcha</Label>
                <Button variant="ghost" size="icon" type="button" aria-label="Refresh captcha" className="h-6 w-6">
                  <RefreshCw className="h-4 w-4" />
                </Button>
            </div>
            <Input id="captcha-input" name="captcha" required className="rounded-full h-12" />
        </div>
    )
}


export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');

    if (email === 'ashraf@nxtinnovation.com' && password === 'ashraf1@') {
      toast({ title: "Login Successful", description: "Redirecting to dashboard..." });
      router.push('/admin/dashboard');
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid credentials. Please try again.",
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-br from-green-200 via-blue-200 to-red-400">
      <div className="w-full max-w-sm">
        <Card className="rounded-2xl shadow-2xl bg-white/90 backdrop-blur-sm">
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold">NexTrade Portal</h1>
                  <p className="text-muted-foreground mt-2">Welcome Back!</p>
                  <p className="text-muted-foreground text-sm">To keep connected with us please login with your personal information.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">User Name</Label>
                <Input id="email" name="email" type="email" required className="rounded-full h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" required className="rounded-full h-12" />
              </div>
              <Captcha />
              <Button type="submit" className="w-full bg-gradient-to-r from-red-500 to-orange-400 hover:from-red-600 hover:to-orange-500 text-white font-bold rounded-full h-12 text-lg">
                LOGIN
              </Button>
            </form>
            <div className="text-center mt-4 text-sm">
                <Link href="#" className="text-muted-foreground hover:text-primary">
                    Forgot password? or Sign Up
                </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
