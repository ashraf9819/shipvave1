
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
    LayoutDashboard, Landmark, CircleDollarSign, ArrowRightLeft, 
    Lock, Wallet, Users, Trophy, Gift, LifeBuoy, Settings, 
    LogOut, ChevronsLeft, X 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { SheetClose } from "./ui/sheet";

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

interface UserProfile {
    name?: string;
    email?: string;
}

const NavLink = ({ item, isMobile, onLinkClick }: { item: typeof navItems[0], isMobile: boolean, onLinkClick: (href: string) => void }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;

  const link = (
    <Link
      href={item.href}
      onClick={() => onLinkClick(item.href)}
      className={cn(
        "flex flex-col items-center justify-center text-center gap-2 rounded-xl p-4 transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-2xl",
        isActive
          ? "bg-white/20 text-white font-bold shadow-lg ring-2 ring-white/50"
          : "bg-white/10 text-white/90 hover:bg-white/20 hover:text-white"
      )}
    >
      <item.icon className="h-7 w-7 transition-transform duration-300 ease-in-out group-hover:scale-110" />
      <span className="text-xs font-semibold">{item.label}</span>
    </Link>
  );

  return isMobile ? <SheetClose asChild>{link}</SheetClose> : link;
};

const UserProfileCard = ({ user }: { user: UserProfile }) => (
    <div className="flex items-center gap-4 p-4">
        <Avatar className="h-12 w-12 border-2 border-white/50">
            <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="person" />
            <AvatarFallback>{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
        </Avatar>
        <div>
            <p className="font-bold text-white">{user.name || "User"}</p>
            <p className="text-xs text-white/80">{user.email || "user@example.com"}</p>
        </div>
    </div>
);

export const NavContent = ({ isMobile = false, onLinkClick }: { isMobile?: boolean, onLinkClick: (href: string) => void }) => {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile>({});

  useEffect(() => {
    const storedUser = localStorage.getItem('next-trade-logged-in-user');
    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
      onLinkClick('/login');
      localStorage.removeItem('next-trade-logged-in-user');
      router.push('/login');
  }

  const logoutButton = (
    <button
        onClick={handleLogout}
        className="flex w-full items-center justify-center gap-4 rounded-lg px-4 py-3 text-base text-white/80 bg-white/10 hover:bg-white/20 hover:text-white"
    >
        <LogOut className="h-5 w-5" />
        <span>Log Out</span>
    </button>
  );

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-purple-400 to-purple-600 p-4 text-white animate-background-pan bg-[length:200%_200%]">
        <header className="flex items-center justify-between pb-4">
             <h2 className="text-lg font-bold text-white">Menu</h2>
            {isMobile && (
                <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                        <X className="h-6 w-6" />
                    </Button>
                </SheetClose>
            )}
        </header>

        <UserProfileCard user={user} />
      
        <nav className="flex-grow grid grid-cols-2 gap-3 p-2 overflow-y-auto">
          {navItems.map((item) => <NavLink key={item.href} item={item} isMobile={isMobile} onLinkClick={onLinkClick} />)}
        </nav>

        <div className="mt-auto pt-2">
            {isMobile ? <SheetClose asChild>{logoutButton}</SheetClose> : logoutButton}
        </div>
    </div>
  )
};

export function Sidebar({ onLinkClick }: { onLinkClick: (href: string) => void }) {
  return (
    <div className="hidden md:block w-72 border-r">
        <NavContent onLinkClick={onLinkClick} />
    </div>
  );
}
