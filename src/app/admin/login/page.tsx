
"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import React from "react";
import Link from "next/link";
import { RefreshCw, Mail, Lock } from "lucide-react";

const Captcha = () => {
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label htmlFor="captcha-input" className="text-gray-400">Captcha</Label>
                <Button variant="ghost" size="icon" type="button" aria-label="Refresh captcha" className="h-6 w-6 text-gray-400 hover:text-white">
                  <RefreshCw className="h-4 w-4" />
                </Button>
            </div>
            <Input id="captcha-input" name="captcha" required className="bg-gray-700 border-gray-600 rounded-full h-12 text-white placeholder-gray-400" placeholder="Enter captcha"/>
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
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="w-full max-w-sm">
        <Card className="rounded-2xl shadow-2xl bg-gray-800/60 backdrop-blur-sm border-gray-700">
          <CardContent className="p-8 text-white">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold">NexTrade</h1>
                  <p className="text-gray-400 mt-2">Admin Portal</p>
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input id="email" name="email" type="email" required className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400" placeholder="Username"/>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input id="password" name="password" type="password" required className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400" placeholder="Password"/>
              </div>
              <Captcha />
              <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold rounded-full h-12 text-lg transition-all duration-300 transform hover:scale-105">
                LOGIN
              </Button>
            </form>
            <div className="text-center mt-6 text-sm">
                <Link href="#" className="text-gray-400 hover:text-white hover:underline">
                    Forgot password?
                </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
