
"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AnimatedLogo } from "@/components/animated-logo";
import { Captcha, CaptchaRef } from "@/components/captcha";
import { User, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState, useRef } from "react";

const IMAGE_STORAGE_KEY = 'next-trade-uploaded-images';
const FALLBACK_IMAGE_URL = "https://storage.googleapis.com/studioprompt-hosting-apps-pub/3a6e3427-466d-49f9-813c-59e8f668744d.png";


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const captchaRef = useRef<CaptchaRef>(null);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const userId = formData.get('userId') as string;
    const password = formData.get('password') as string;

    const storedUsers = localStorage.getItem('next-trade-users');
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    const foundUser = users.find((user: any) => user.id === userId && user.password === password);

    if (foundUser) {
        localStorage.setItem('next-trade-logged-in-user', JSON.stringify(foundUser));
        toast({ title: "Login Successful", description: "Redirecting to dashboard..." });
        router.push('/dashboard');
    } else {
        toast({
            variant: "destructive",
            title: "Login Failed",
            description: "Invalid User ID or password.",
        });
        captchaRef.current?.generateCaptcha();
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gray-900 p-4">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-lighten filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-lighten filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 -left-20 w-80 h-80 bg-pink-500 rounded-full mix-blend-lighten filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="w-full max-w-sm z-10">
        <div className="flex justify-center mb-8">
            <AnimatedLogo />
        </div>
        <Card className="rounded-2xl shadow-2xl bg-gray-800/60 backdrop-blur-sm border-gray-700 text-white">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline">Welcome Back!</CardTitle>
            <CardDescription className="text-gray-400">
              To keep connected with us please login with your personal information.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="userId">User ID</Label>
                 <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="userId" name="userId" type="text" placeholder="Enter your User ID" required className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400"/>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                 <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="password" name="password" type="password" required className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400" placeholder="Password"/>
                </div>
              </div>
              <Captcha ref={captchaRef} />
              <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold rounded-full h-12 text-lg transition-all duration-300 transform hover:scale-105">
                LOGIN
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex-col gap-4">
             <div className="text-center text-sm">
                <Link href="#" className="text-gray-400 hover:text-white hover:underline">
                    Forgot password?
                </Link>
            </div>
            <p className="text-sm text-gray-400">
              Don't have an account?{" "}
              <Link href="/signup" className="font-semibold text-white hover:underline">
                Sign up
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
