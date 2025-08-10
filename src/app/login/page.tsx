
"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import { Captcha } from "@/components/captcha";
import { User, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";

const IMAGE_STORAGE_KEY = 'next-trade-uploaded-images';
const FALLBACK_IMAGE_URL = "https://storage.googleapis.com/studioprompt-hosting-apps-pub/3a6e3427-466d-49f9-813c-59e8f668744d.png";


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [backgroundImage, setBackgroundImage] = useState(FALLBACK_IMAGE_URL);

  useEffect(() => {
    const storedImages = localStorage.getItem(IMAGE_STORAGE_KEY);
    if (storedImages) {
      const images = JSON.parse(storedImages);
      if (images.length > 0 && images[0].url) {
        setBackgroundImage(images[0].url);
      }
    }
  }, []);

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
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
       <Image
        src={backgroundImage}
        alt="Logistics background with container ship, train, and truck"
        fill
        className="object-cover -z-20"
        data-ai-hint="logistics transportation"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />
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
