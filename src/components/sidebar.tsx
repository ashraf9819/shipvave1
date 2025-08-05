"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Landmark, Wallet, Lock, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/deposit", icon: Landmark, label: "Deposit" },
  { href: "/year-deposit", icon: Lock, label: "Year Deposit" },
  { href: "/wallet", icon: Wallet, label: "Wallet Address" },
];

const NavLink = ({ item, isMobile = false, onClick }: { item: typeof navItems[0], isMobile?: boolean, onClick?: () => void }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:bg-primary/20 hover:text-primary",
        isActive ? "bg-primary/10 text-primary font-semibold" : "text-muted-foreground",
        isMobile ? "text-lg" : "text-base"
      )}
    >
      <item.icon className="h-5 w-5" />
      {item.label}
    </Link>
  );
}

const NavContent = ({ isMobile = false, onLinkClick }: { isMobile?: boolean, onLinkClick?: () => void }) => {
  const router = useRouter();
  return (
    <div className="flex flex-col h-full">
      <div>
        <div className={cn("flex items-center gap-2 px-4 mb-6", isMobile ? "pt-4" : "h-16")}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-primary">
                <path d="M12 2L1 9l4 2.18v6.32l7 4.5 7-4.5v-6.32L23 9l-11-7zm-7.01 9.32L12 15.69l7.01-4.37-4.01-2.18-3 1.8-3-1.8-4.01 2.18z"/>
            </svg>
            <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
        </div>
        <nav className="flex flex-col gap-2 px-4">
          {navItems.map((item) => <NavLink key={item.href} item={item} isMobile={isMobile} onClick={onLinkClick} />)}
        </nav>
      </div>
      <div className="mt-auto p-4">
        <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive" onClick={() => router.push('/login')}>
            <LogOut className="h-5 w-5" />
            <span className={cn(isMobile ? "text-lg" : "text-base")}>Log Out</span>
        </Button>
      </div>
    </div>
  )
};


export function Sidebar() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  return (
    <>
      <div className="hidden md:block w-64 bg-muted/60 border-r">
          <NavContent />
      </div>

      <header className="md:hidden sticky top-0 z-10 flex items-center justify-between p-2 bg-background/80 backdrop-blur-sm border-b">
         <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-3/4 p-0">
            <NavContent isMobile onLinkClick={() => setIsSheetOpen(false)}/>
          </SheetContent>
        </Sheet>
        <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-primary">
                <path d="M12 2L1 9l4 2.18v6.32l7 4.5 7-4.5v-6.32L23 9l-11-7zm-7.01 9.32L12 15.69l7.01-4.37-4.01-2.18-3 1.8-3-1.8-4.01 2.18z"/>
            </svg>
            <h1 className="text-xl font-bold text-primary">Dashboard</h1>
        </div>
      </header>
    </>
  );
}
