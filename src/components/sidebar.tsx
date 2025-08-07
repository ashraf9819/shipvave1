
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Landmark, Wallet, Lock, LogOut, Menu, X, ChevronsLeft, ChevronsRight, Settings, CircleDollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/deposit", icon: Landmark, label: "Deposit" },
  { href: "/withdrawal", icon: CircleDollarSign, label: "Withdrawal" },
  { href: "/premium-deposit", icon: Lock, label: "Premium Deposit" },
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
          ? "bg-primary text-primary-foreground font-semibold shadow-md" 
          : "text-muted-foreground hover:bg-muted/80 hover:text-foreground",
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
    <div className={cn("flex items-center gap-2 px-4 h-16", isCollapsed && "justify-center")}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-primary">
            <path d="M12 2L1 9l4 2.18v6.32l7 4.5 7-4.5v-6.32L23 9l-11-7zm-7.01 9.32L12 15.69l7.01-4.37-4.01-2.18-3 1.8-3-1.8-4.01 2.18z"/>
        </svg>
        <h1 className={cn("text-xl font-bold text-foreground whitespace-nowrap", isCollapsed && "hidden")}>NexTrade</h1>
    </div>
);


const NavContent = ({ isMobile = false, onLinkClick, isCollapsed, toggleCollapse }: { isMobile?: boolean, onLinkClick?: () => void, isCollapsed: boolean, toggleCollapse: () => void }) => {
  const router = useRouter();

  return (
    <div className="flex flex-col h-full bg-muted/40">
      <NavHeader isCollapsed={isCollapsed && !isMobile} />
      <nav className="flex flex-col gap-2 p-2">
          {navItems.map((item) => <NavLink key={item.href} item={item} isMobile={isMobile} onClick={onLinkClick} isCollapsed={isCollapsed && !isMobile} />)}
      </nav>
      <div className="mt-auto p-2">
         {!isMobile && (
          <Button variant="ghost" size="icon" className="w-full justify-center text-muted-foreground hover:text-foreground mb-2" onClick={toggleCollapse} title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}>
              {isCollapsed ? <ChevronsRight className="h-5 w-5" /> : <ChevronsLeft className="h-5 w-5" />}
          </Button>
        )}
        <Button variant="ghost" className={cn("w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10", isCollapsed && !isMobile && "justify-center")} onClick={() => router.push('/login')} title="Log Out">
            <LogOut className="h-5 w-5" />
            <span className={cn(isMobile ? "text-lg" : "text-base", isCollapsed && !isMobile && "hidden")}>Log Out</span>
        </Button>
      </div>
    </div>
  )
};


export function Sidebar() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  return (
    <>
      <div className={cn("hidden md:block border-r transition-all duration-300 ease-in-out", isCollapsed ? "w-20" : "w-64")}>
          <NavContent isCollapsed={isCollapsed} toggleCollapse={toggleCollapse} />
      </div>

      <header className="md:hidden sticky top-0 z-40 flex items-center justify-between p-2 bg-background/80 backdrop-blur-sm border-b">
         <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-3/4 p-0 bg-transparent border-none">
            <NavContent isMobile onLinkClick={() => setIsSheetOpen(false)} isCollapsed={false} toggleCollapse={() => {}}/>
          </SheetContent>
        </Sheet>
        <div className="flex items-center gap-2 pr-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-primary">
                <path d="M12 2L1 9l4 2.18v6.32l7 4.5 7-4.5v-6.32L23 9l-11-7zm-7.01 9.32L12 15.69l7.01-4.37-4.01-2.18-3 1.8-3-1.8-4.01 2.18z"/>
            </svg>
            <h1 className="text-xl font-bold text-foreground">NexTrade</h1>
        </div>
      </header>
    </>
  );
}
