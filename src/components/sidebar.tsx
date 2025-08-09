
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Landmark, Wallet, Lock, LogOut, Menu, ChevronsLeft, ChevronsRight, Settings, CircleDollarSign, X, ArrowRightLeft, Rocket, Users, LifeBuoy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "./ui/sheet";
import { Logo } from "./logo";
import { AnimatedLogo } from "./animated-logo";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/deposit", icon: Landmark, label: "Deposit" },
  { href: "/withdrawal", icon: CircleDollarSign, label: "Withdrawal" },
  { href: "/transfer", icon: ArrowRightLeft, label: "Transfer" },
  { href: "/premium-deposit", icon: Lock, label: "Premium Deposit" },
  { href: "/wallet", icon: Wallet, label: "Wallet Address" },
  { href: "/referrals", icon: Users, label: "My Referrals" },
  { href: "/support", icon: LifeBuoy, label: "Support" },
  { href: "/profile", icon: Settings, label: "Settings" },
];

const NavLink = ({ item, isMobile = false, onClick, isCollapsed }: { item: typeof navItems[0], isMobile?: boolean, onClick?: (href: string) => void, isCollapsed?: boolean }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  
  const handleClick = () => {
      if (onClick) {
          onClick(item.href);
      }
  };

  return (
    <Link
      href={item.href}
      onClick={handleClick}
      title={isCollapsed ? item.label : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 transition-all",
        isActive
          ? (isMobile ? "bg-primary/10 text-primary" : "bg-primary text-primary-foreground font-semibold shadow-md")
          : (isMobile ? "text-muted-foreground hover:bg-muted/50" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"),
        isMobile ? "text-lg" : "text-base",
        isCollapsed && "justify-center"
      )}
    >
      <item.icon className="h-5 w-5" />
      <span className={cn(isCollapsed && !isMobile && "hidden")}>{item.label}</span>
    </Link>
  );
}

const NavHeader = ({ isCollapsed }: { isCollapsed: boolean }) => (
    <div className={cn("flex items-center gap-2 px-4 h-16 border-b", isCollapsed ? "justify-center" : "justify-start")}>
        <Logo className={cn("text-primary", isCollapsed && "[&>h1]:hidden")}/>
    </div>
);

const AnimatedFooter = ({ isCollapsed }: { isCollapsed: boolean }) => (
  <div className={cn("text-center text-xs text-muted-foreground animate-gradient-shine p-2", isCollapsed && "hidden")}>
      <p className="font-bold">SHIPVAVE.COM</p>
      <p>A INTERNATIONAL CARGO</p>
      <p>© 2025 All Rights Reserved</p>
  </div>
);


export const NavContent = ({ isMobile = false, onLinkClick, isCollapsed, toggleCollapse }: { isMobile?: boolean, onLinkClick?: (href: string) => void, isCollapsed: boolean, toggleCollapse: () => void }) => {
  const router = useRouter();

  const handleLogout = () => {
      if (onLinkClick) {
          onLinkClick('/login'); // Trigger loading state
      }
      localStorage.removeItem('next-trade-logged-in-user');
      router.push('/login');
  }

  if (isMobile) {
    return (
        <div className="flex flex-col h-full">
            <header className="flex items-center justify-between p-4 border-b">
                <Logo />
                 <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="active:bg-primary/20">
                        <X className="h-6 w-6" />
                    </Button>
                </SheetClose>
            </header>
            <nav className="flex-grow flex flex-col gap-2 p-4">
                {navItems.map((item) => <NavLink key={item.href} item={item} isMobile={isMobile} onClick={onLinkClick} isCollapsed={isCollapsed} />)}
            </nav>
            <div className="p-4 border-t">
                 <Button variant="ghost" className={cn("w-full justify-start gap-3 text-muted-foreground", isMobile && "text-lg")} onClick={handleLogout}>
                    <LogOut className="h-5 w-5" />
                    <span>Log Out</span>
                </Button>
            </div>
            <div className="border-t">
                <AnimatedFooter isCollapsed={false} />
            </div>
        </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-background">
      <NavHeader isCollapsed={isCollapsed} />
      <nav className="flex-grow flex flex-col gap-2 p-4">
          {navItems.map((item) => <NavLink key={item.href} item={item} isCollapsed={isCollapsed} onClick={onLinkClick} />)}
      </nav>
      <div className="mt-auto p-2 border-t">
         {!isMobile && (
          <Button variant="ghost" className="w-full justify-center text-muted-foreground hover:text-foreground mb-2" onClick={toggleCollapse} title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}>
              {isCollapsed ? <ChevronsRight className="h-5 w-5" /> : <ChevronsLeft className="h-5 w-5" />}
          </Button>
        )}
        <Button variant="ghost" className={cn("w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10", isCollapsed && "justify-center")} onClick={handleLogout} title="Log Out">
            <LogOut className="h-5 w-5" />
            <span className={cn(isCollapsed && "hidden")}>Log Out</span>
        </Button>
        <div className="border-t mt-2">
            <AnimatedFooter isCollapsed={isCollapsed} />
        </div>
      </div>
    </div>
  )
};


export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const pathname = usePathname();
  
  const toggleCollapse = () => setIsCollapsed(!isCollapsed);
  
   useEffect(() => {
        setIsNavigating(false);
    }, [pathname]);

  const handleLinkClick = (href: string) => {
    if (pathname !== href) {
        setIsNavigating(true);
    }
  };

  if(isNavigating) {
      return (
          <div className={cn("hidden md:flex md:flex-col border-r transition-all duration-300 ease-in-out items-center justify-center", isCollapsed ? "w-20" : "w-64")}>
              <AnimatedLogo />
          </div>
      )
  }

  return (
    <div className={cn("hidden md:flex md:flex-col border-r transition-all duration-300 ease-in-out", isCollapsed ? "w-20" : "w-64")}>
        <NavContent isCollapsed={isCollapsed} toggleCollapse={toggleCollapse} onLinkClick={handleLinkClick}/>
    </div>
  );
}
