
"use client";

import { Sidebar, NavContent } from "./sidebar";
import { Button } from "@/components/ui/button";
import { LogOut, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatedLogo } from "./animated-logo";
import { Card } from "./ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import Link from "next/link";
import { Logo } from "./logo";

interface UserProfile {
    id?: string;
    name?: string;
    email?: string;
}

const getAvatarStorageKey = (userId: string) => `avatar-for-user-${userId}`;

export function UserLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isLoading, setIsLoading] = useState(true);
    const [isNavigating, setIsNavigating] = useState(false);
    const [isMobileMenuОpen, setIsMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<UserProfile>({});
    const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);


    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            if (parsedUser.id) {
                const storedAvatar = localStorage.getItem(getAvatarStorageKey(parsedUser.id));
                if (storedAvatar) {
                    setAvatarUrl(storedAvatar);
                }
            }
        }
        
        const isMaintenanceMode = localStorage.getItem('next-trade-maintenance-mode') === 'true';
        if (isMaintenanceMode) {
            router.replace('/maintenance');
        } else {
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
        setIsMobileMenuOpen(false); // Close mobile menu on navigation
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
      <Sidebar onLinkClick={handleLinkClick} />
       <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden flex h-16 items-center justify-between border-b bg-background px-4">
            <Sheet open={isMobileMenuОpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full max-w-sm p-0 border-none">
                    <NavContent isMobile={true} onLinkClick={handleLinkClick} />
                </SheetContent>
            </Sheet>
            
            <Logo className="text-foreground" />

            <Link href="/profile">
              <Avatar className="h-9 w-9 cursor-pointer">
                  <AvatarImage src={avatarUrl} alt={user.name} />
                  <AvatarFallback>{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
              </Avatar>
            </Link>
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
         <footer className="p-4">
            <Card className="bg-gray-900 text-gray-300 p-6 rounded-lg text-xs">
                <p>Copyright © 2022- 2025 ShipVave Operating Company, LLC. All Rights Reserved. The ShipVave word trademark mark is a registered trademark of ShipVave Operating Company, LLC in the US and other countries. The ShipVave Company International Transport is a registered trademark of , LLC in the US.</p>
            </Card>
        </footer>
      </div>
    </div>
  );
}
