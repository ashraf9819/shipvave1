
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Landmark, Wallet, Lock, LogOut, Menu, ChevronsLeft, ChevronsRight, Settings, CircleDollarSign, X, ArrowRightLeft, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "./ui/sheet";
import { Logo } from "./logo";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/deposit", icon: Landmark, label: "Deposit" },
  { href: "/withdrawal", icon: CircleDollarSign, label: "Withdrawal" },
  { href: "/transfer", icon: ArrowRightLeft, label: "Transfer" },
  { href: "/premium-deposit", icon: Lock, label: "Premium Deposit" },
  { href: "/transfer-to-premium", icon: Rocket, label: "Transfer to Premium" },
  { href: "/wallet", icon: Wallet, label: "Wallet Address" },
  { href: "/profile", icon: Settings, label: "Settings" },
];

const NavLink = ({ item, isMobile = false, onClick, isCollapsed }: { item: typeof navItems[0], isMobile?: boolean, onClick?: () => void, isCollapsed?: boolean }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  return (
    <Link
      href={item.href}
      onClick={onClick}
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


export const NavContent = ({ isMobile = false, onLinkClick, isCollapsed, toggleCollapse }: { isMobile?: boolean, onLinkClick?: () => void, isCollapsed: boolean, toggleCollapse: () => void }) => {
  const router = useRouter();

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
                <Button variant="ghost" className={cn("w-full justify-start gap-3 text-muted-foreground", isMobile && "text-lg")} onClick={() => {
                    localStorage.removeItem('next-trade-logged-in-user');
                    router.push('/login');
                }}>
                    <LogOut className="h-5 w-5" />
                    <span>Log Out</span>
                </Button>
            </div>
        </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-background">
      <NavHeader isCollapsed={isCollapsed} />
      <nav className="flex-grow flex flex-col gap-2 p-4">
          {navItems.map((item) => <NavLink key={item.href} item={item} isCollapsed={isCollapsed} />)}
      </nav>
      <div className="p-2 border-t">
         {!isMobile && (
          <Button variant="ghost" className="w-full justify-center text-muted-foreground hover:text-foreground mb-2" onClick={toggleCollapse} title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}>
              {isCollapsed ? <ChevronsRight className="h-5 w-5" /> : <ChevronsLeft className="h-5 w-5" />}
          </Button>
        )}
        <Button variant="ghost" className={cn("w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10", isCollapsed && "justify-center")} onClick={() => {
            localStorage.removeItem('next-trade-logged-in-user');
            router.push('/login');
          }} title="Log Out">
            <LogOut className="h-5 w-5" />
            <span className={cn(isCollapsed && "hidden")}>Log Out</span>
        </Button>
      </div>
    </div>
  )
};


export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  return (
    <div className={cn("hidden md:flex md:flex-col border-r transition-all duration-300 ease-in-out", isCollapsed ? "w-20" : "w-64")}>
        <NavContent isCollapsed={isCollapsed} toggleCollapse={toggleCollapse} />
    </div>
  );
}
