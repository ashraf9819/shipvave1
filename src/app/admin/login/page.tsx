
"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import React from "react";
import { Infinity } from "lucide-react";
import { Captcha } from "@/components/captcha";
import Link from "next/link";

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
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-br from-cyan-100 via-white to-red-200">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-6">
            <Infinity className="h-12 w-12 text-black" />
        </div>
        <Card className="rounded-2xl shadow-2xl">
          <CardHeader className="text-center">
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">User Name</Label>
                <Input id="email" name="email" type="email" placeholder="" required className="rounded-full h-12" />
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
