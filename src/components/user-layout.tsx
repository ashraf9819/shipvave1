

"use client";

import { Sidebar } from "./sidebar";
import { Button } from "@/components/ui/button";
import { LogOut, Menu, X, LayoutDashboard, Landmark, CircleDollarSign, ArrowRightLeft, Lock, Wallet, Users, Trophy, Gift, LifeBuoy, Settings } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatedLogo } from "./animated-logo";
import { Card } from "./ui/card";
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";


const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/deposit", icon: Landmark, label: "Deposit" },
  { href: "/withdrawal", icon: CircleDollarSign, label: "Withdrawal" },
  { href: "/transfer", icon: ArrowRightLeft, label: "Transfer" },
  { href: "/premium-deposit", icon: Lock, label: "Premium Deposit" },
  { href: "/wallet", icon: Wallet, label: "Wallet Address" },
  { href: "/referrals", icon: Users, label: "My Referrals" },
  { href: "/rank-reward", icon: Trophy, label: "Rank Reward" },
  { href: "/gift-crate", icon: Gift, label: "Gift Crate" },
  { href: "/support", icon: LifeBuoy, label: "Support" },
  { href: "/profile", icon: Settings, label: "Settings" },
];

const MobileNavMenu = ({onLinkClick}: {onLinkClick: (href:string) => void}) => (
    <div className="grid grid-cols-3 gap-4 p-4">
        {navItems.map((item) => (
            <DialogClose asChild key={item.href}>
                 <Link href={item.href} onClick={() => onLinkClick(item.href)}>
                    <Card className="aspect-square flex flex-col items-center justify-center text-center p-2 hover:bg-primary/10 hover:shadow-lg transition-all">
                        <item.icon className="h-8 w-8 text-primary mb-2" />
                        <span className="text-xs font-medium">{item.label}</span>
                    </Card>
                </Link>
            </DialogClose>
        ))}
    </div>
);


export function UserLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isLoading, setIsLoading] = useState(true);
    const [isNavigating, setIsNavigating] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


    useEffect(() => {
        const isMaintenanceMode = localStorage.getItem('next-trade-maintenance-mode') === 'true';
        if (isMaintenanceMode) {
            router.replace('/maintenance');
        } else {
            // Add a small delay to allow the animation to be seen
            const timer = setTimeout(() => setIsLoading(false), 500);
            return () => clearTimeout(timer);
        }
    }, [pathname, router]);
    
    useEffect(() => {
        setIsNavigating(false);
    }, [pathname]);

    const handleLinkClick = (href: string) => {
        if (pathname !== href) {
            setIsNavigating(true);
        }
        setIsMobileMenuOpen(false);
    };


    if (isLoading || isNavigating) {
      return (
        <div className="flex h-screen items-center justify-center bg-background">
          <AnimatedLogo />
        </div>
      );
    }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <Sidebar />
       <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden flex h-16 items-center justify-between border-b bg-background px-4">
            <Dialog open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <DialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-6 w-6" />
                    </Button>
                </DialogTrigger>
                <DialogContent className="h-full w-full max-h-screen max-w-full rounded-none p-0 flex flex-col">
                    <DialogHeader className="flex flex-row items-center justify-between border-b p-4">
                        <Logo />
                        <DialogClose asChild>
                             <Button variant="ghost" size="icon">
                                <X className="h-6 w-6" />
                            </Button>
                        </DialogClose>
                    </DialogHeader>
                    <div className="overflow-y-auto">
                        <MobileNavMenu onLinkClick={handleLinkClick} />
                    </div>
                </DialogContent>
            </Dialog>
            <Button variant="ghost" size="icon" onClick={() => router.push('/login')}>
                <LogOut className="h-5 w-5" />
            </Button>
        </header>
        <main className="flex-grow p-4 md:p-6 overflow-y-auto">
          <div 
            className="fixed top-0 right-0 w-1/2 h-full bg-gradient-to-br from-red-200 via-orange-200 to-yellow-200 opacity-20 blur-3xl -z-10"
            style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 80% 100%)' }}
          />
          <div 
            className="fixed top-0 left-0 w-1/2 h-full bg-gradient-to-tl from-green-200 via-teal-200 to-blue-200 opacity-20 blur-3xl -z-10" 
            style={{ clipPath: 'polygon(0 0, 80% 0, 20% 100%, 0% 100%)' }}
          />
          {children}
        </main>
         <footer className="p-4 hidden md:block">
            <Card className="bg-gray-900 text-gray-300 p-6 rounded-lg text-xs">
                <p>Copyright © 2016- 2025 ShipVave Operating Company, LLC. All Rights Reserved. The ShipVave word mark is a registered trademark of ShipVave Operating Company, LLC in the US and other countries. The ShipVave Company International Transport is a registered trademark of , LLC in the US.</p>
            </Card>
        </footer>
      </div>
    </div>
  );
}
