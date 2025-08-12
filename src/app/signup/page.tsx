
"use client";

import Link from "next/link";
import Image from "next/image";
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
import React, { useState, useEffect } from "react";
import { User, Mail, Lock, Phone, Globe, Gift, Eye, EyeOff, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const IMAGE_STORAGE_KEY = 'next-trade-uploaded-images';
const FALLBACK_IMAGE_URL = "https://storage.googleapis.com/studioprompt-hosting-apps-pub/3a6e3427-466d-49f9-813c-59e8f668744d.png";
const MESSAGE_STORAGE_KEY = 'next-trade-rotating-messages';


export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState(FALLBACK_IMAGE_URL);
  const [contactNumber, setContactNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const storedImages = localStorage.getItem(IMAGE_STORAGE_KEY);
    if (storedImages) {
      const images = JSON.parse(storedImages);
      if (images.length > 0 && images[0].url) {
        setBackgroundImage(images[0].url);
      }
    }
  }, []);

  const handleCountryChange = (countryValue: string) => {
    const selectedCountry = countries.find(c => c.value === countryValue);
    if (selectedCountry) {
        setContactNumber(selectedCountry.code + " ");
    }
  };

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const fullname = formData.get('fullname') as string;
    const email = formData.get('email') as string;
    const countryValue = formData.get('country') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirm-password') as string;
    const referralId = formData.get('referral') as string;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
        toast({
            variant: "destructive",
            title: "Invalid Password",
            description: "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.",
        });
        setIsSubmitting(false);
        return;
    }

    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: "Passwords do not match.",
      });
      setIsSubmitting(false);
      return;
    }

    const storedUsers = localStorage.getItem('next-trade-users');
    let users = storedUsers ? JSON.parse(storedUsers) : [];

    const emailExists = users.some((user: any) => user.email === email);
    if (emailExists) {
        toast({
            variant: "destructive",
            title: "Signup Failed",
            description: "This email address is already in use.",
        });
        setIsSubmitting(false);
        return;
    }

    const contactExists = users.some((user: any) => user.mobile === contactNumber);
    if (contactExists) {
        toast({
            variant: "destructive",
            title: "Signup Failed",
            description: "This contact number is already in use.",
        });
        setIsSubmitting(false);
        return;
    }
    
    const newUser = {
      id: `SIP${Math.floor(10000000 + Math.random() * 90000000)}`,
      name: fullname,
      email: email,
      mobile: contactNumber,
      country: countries.find(c => c.value === countryValue)?.label || countryValue,
      password: password,
      investWallet: "$0.00",
      investWalletPremium: "$0.00",
      monthlyIncome: "$0.00",
      totalIncome: "$0.00",
      subscription: "$0.00",
      oneYearIncome: "$0.00",
      bonusSubscription: "$0.00",
      referralId: `REF-${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
      totalReferrals: 0,
      referralEarnings: "$0",
      referredBy: referralId || undefined,
      createdAt: new Date().toISOString(),
    };

    if (referralId) {
        const referringUserIndex = users.findIndex((user: any) => user.referralId === referralId);
        if (referringUserIndex !== -1) {
            users[referringUserIndex].totalReferrals = (users[referringUserIndex].totalReferrals || 0) + 1;
        } else {
             toast({
                variant: "destructive",
                title: "Invalid Referral ID",
                description: "The provided referral ID does not exist.",
            });
            setIsSubmitting(false);
            return;
        }
    }

    users.push(newUser);
    
    localStorage.setItem('next-trade-users', JSON.stringify(users));

    const storedMessages = localStorage.getItem(MESSAGE_STORAGE_KEY);
    let messages = storedMessages ? JSON.parse(storedMessages) : [];
    const newWelcomeMessage = {
        id: messages.length > 0 ? Math.max(...messages.map((m: any) => m.id)) + 1 : 1,
        content: `${fullname} has just join from ${newUser.country}.`
    };
    messages.push(newWelcomeMessage);
    localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(messages));

    // Send welcome email
    try {
      const emailBody = `Welcome, ${newUser.name}\n\nCongratulations on signing up with SHIPVAVE.\nWe welcome you to SHIPVAVE where we all are going to work together in Container the complete Eco-system of SHIPVAVE and cashbacks and beautifully designed working incomes.\nFor reference, here's your login information:\n\nUserid: ${newUser.id}\nProfile Password: ${newUser.password}\n\nThanks,\nShipVave Team`;
      
      const emailResponse = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: newUser.email,
          subject: `Welcome to ShipVave-${newUser.id}`,
          body: emailBody,
        }),
      });

      if (emailResponse.ok) {
        toast({
          title: "Registration Successful",
          description: "A welcome email has been sent.",
        });
      } else {
         const errorData = await emailResponse.json();
         toast({
            title: "Registration Successful, but email failed.",
            description: errorData.error || "Could not send welcome email.",
            variant: "destructive"
        });
      }
    } catch (error) {
       toast({
            title: "Registration Successful, but email failed.",
            description: "An error occurred while trying to send the welcome email.",
            variant: "destructive"
        });
    }

    form.reset();
    setContactNumber("");
    setIsSubmitting(false);
    router.push('/login');
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center p-4">
        <Image
            src={backgroundImage}
            alt="Logistics background with container ship, train, and truck"
            fill
            className="object-cover -z-20"
            data-ai-hint="logistics transportation"
        />
        <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="w-full max-w-md py-8">
        <Logo className="justify-center mb-8 text-white" />
        <Card className="rounded-2xl shadow-2xl bg-gray-800/60 backdrop-blur-sm border-gray-700 text-white">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline">Create Account</CardTitle>
            <CardDescription className="text-gray-400">Join NexTrade Portal today!</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullname">Full Name</Label>
                <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="fullname" name="fullname" placeholder="John Doe" required disabled={isSubmitting} className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                 <div className="relative">
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 z-10" />
                    <Select name="country" required onValueChange={handleCountryChange} disabled={isSubmitting}>
                      <SelectTrigger id="country" className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400">
                        <SelectValue placeholder="Select your country" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 text-white border-gray-700">
                        {countries.map((country) => (
                          <SelectItem key={country.value} value={country.value} className="focus:bg-gray-700">
                            {country.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                 </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number</Label>
                 <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input 
                        id="contact" 
                        name="contact" 
                        type="tel" 
                        placeholder="Contact number" 
                        required 
                        disabled={isSubmitting}
                        className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                     />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                 <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="email" name="email" type="email" placeholder="you@example.com" required disabled={isSubmitting} className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400" />
                 </div>
                <p className="text-xs text-gray-500 px-4">Please enter the correct email address. This cannot be changed later.</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                   <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-gray-400 cursor-pointer" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs bg-gray-900 text-white border-gray-700">
                        <ul className="list-disc list-inside text-xs space-y-1">
                          <li>Minimum 8 characters</li>
                          <li>At least 1 uppercase letter (A-Z)</li>
                          <li>At least 1 lowercase letter (a-z)</li>
                          <li>At least 1 number (0-9)</li>
                          <li>At least 1 special character (@,$,!,%,*,?,&)</li>
                        </ul>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                 <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="password" name="password" type={showPassword ? "text" : "password"} required placeholder="Password" disabled={isSubmitting} className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 pr-12 text-white placeholder-gray-400" />
                    <Button type="button" variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 text-gray-400 hover:text-white" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                 <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="confirm-password" name="confirm-password" type={showConfirmPassword ? "text" : "password"} placeholder="Confirm Password" required disabled={isSubmitting} className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 pr-12 text-white placeholder-gray-400" />
                    <Button type="button" variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 text-gray-400 hover:text-white" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="referral">Referral ID (Optional)</Label>
                 <div className="relative">
                    <Gift className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input id="referral" name="referral" placeholder="Enter referral ID" disabled={isSubmitting} className="bg-gray-700 border-gray-600 rounded-full h-12 pl-12 text-white placeholder-gray-400" />
                </div>
              </div>

              <Captcha />

              <div className="flex items-center space-x-2 px-2">
                <Checkbox id="terms" required disabled={isSubmitting} className="border-gray-500 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500" />
                <Label htmlFor="terms" className="text-sm font-normal text-gray-400">
                  I agree with the website's <Link href="#" className="font-semibold text-white hover:underline">Terms and Conditions</Link>
                </Label>
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold rounded-full h-12 text-lg transition-all duration-300 transform hover:scale-105">
                {isSubmitting ? "REGISTERING..." : "REGISTER NOW"}
              </Button>
            </form>
          </CardContent>
          <div className="p-6 pt-0 flex justify-center">
            <p className="text-sm text-gray-400">
              Already a member?{" "}
              <Link href="/login" className="font-semibold text-white hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}
