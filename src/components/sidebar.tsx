
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Landmark, Wallet, Lock, LogOut, Menu, ChevronsLeft, ChevronsRight, Settings, CircleDollarSign, X, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Logo } from "./logo";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/deposit", icon: Landmark, label: "Deposit" },
  { href: "/withdrawal", icon: CircleDollarSign, label: "Withdrawal" },
  { href: "/premium-deposit", icon: Lock, label: "Year Deposit" },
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
          ? (isMobile ? "bg-black/10 text-accent-foreground font-semibold" : "bg-primary text-primary-foreground font-semibold shadow-md")
          : (isMobile ? "text-accent-foreground/80 hover:bg-black/5 hover:text-accent-foreground" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"),
        isMobile ? "text-lg" : "text-base",
        isCollapsed && "justify-center"
      )}
    >
      <item.icon className="h-5 w-5" />
      <span className={cn(isCollapsed && !isMobile && "hidden")}>{item.label}</span>
    </Link>
  );
}

const NavHeader = ({ isCollapsed, isMobile=false }: { isCollapsed: boolean, isMobile?: boolean }) => (
    <div className={cn("flex items-center gap-2 px-4 h-16 border-b", isCollapsed ? "justify-center" : "justify-start")}>
        <Logo className={cn("text-primary", isCollapsed && !isMobile && "[&>h1]:hidden")}/>
    </div>
);

interface UserProfile {
    name?: string;
    email?: string;
}

const UserProfileCard = () => {
    const [user, setUser] = useState<UserProfile>({});

    useEffect(() => {
        const storedUser = localStorage.getItem('next-trade-logged-in-user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <div className="p-4">
            <div className="rounded-lg bg-accent-foreground/10 p-4 space-y-2">
                <Avatar className="h-12 w-12">
                    <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="person" />
                    <AvatarFallback>{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="text-sm text-accent-foreground/80">Hi, Mohammad</p>
                    <h3 className="font-bold text-accent-foreground">{user.name || "User"}</h3>
                    <p className="text-xs text-accent-foreground/60">{user.email || "user@example.com"}</p>
                </div>
            </div>
        </div>
    );
}


export const NavContent = ({ isMobile = false, onLinkClick, isCollapsed, toggleCollapse }: { isMobile?: boolean, onLinkClick?: () => void, isCollapsed: boolean, toggleCollapse: () => void }) => {
  const router = useRouter();

  if (isMobile) {
    return (
        <div className="flex flex-col h-full bg-accent text-accent-foreground">
            <header className="flex items-center justify-end p-4">
                <Button variant="ghost" size="icon" onClick={onLinkClick}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
            </header>
            <UserProfileCard />
            <nav className="flex-grow flex flex-col gap-2 p-4">
                {navItems.map((item) => <NavLink key={item.href} item={item} isMobile={isMobile} onClick={onLinkClick} isCollapsed={isCollapsed} />)}
            </nav>
            <div className="p-4 border-t border-accent-foreground/20">
                <Button variant="ghost" className={cn("w-full justify-start gap-3 text-accent-foreground/80 hover:bg-black/5 hover:text-accent-foreground", isMobile && "text-lg")} onClick={() => {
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
