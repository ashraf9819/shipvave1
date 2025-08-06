
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import { Captcha } from "@/components/captcha";
import { Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="w-full max-w-sm">
        <Logo className="justify-center mb-8 text-white" />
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
                <Label htmlFor="email">User ID / Email</Label>
                 <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="email" type="email" placeholder="you@example.com" required className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400"/>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                 <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="password" type="password" required className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400" placeholder="Password"/>
                </div>
              </div>
              <Captcha />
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
