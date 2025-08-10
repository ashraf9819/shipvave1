

"use client";

import { Sidebar } from "./sidebar";
import { Button } from "@/components/ui/button";
import { LogOut, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatedLogo } from "./animated-logo";
import { Card } from "./ui/card";
import { MobileBottomNav } from "./mobile-bottom-nav";


export function UserLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isLoading, setIsLoading] = useState(true);
    const [isNavigating, setIsNavigating] = useState(false);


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
        <main className="flex-grow p-4 md:p-6 overflow-y-auto mb-16 md:mb-0">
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
        <MobileBottomNav />
      </div>
    </div>
  );
}
