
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
import { AnimatedLogo } from "./animated-logo";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/deposit", icon: Landmark, label: "Deposit" },
  { href: "/withdrawal", icon: CircleDollarSign, label: "Withdrawal" },
  { href: "/transfer", icon: ArrowRightLeft, label: "Transfer" },
  { href: "/premium-deposit", icon: Lock, label: "Premium Deposit" },
  { href: "/gift-crate", icon: Gift, label: "Gift Crate" },
  { href: "/wallet", icon: Wallet, label: "Wallet Address" },
  { href: "/referrals", icon: Users, label: "My Referrals" },
  { href: "/support", icon: LifeBuoy, label: "Support" },
  { href: "/profile", icon: Settings, label: "Settings" },
];

interface UserProfile {
    id?: string;
    name?: string;
    email?: string;
}

const getAvatarStorageKey = (userId: string) => `avatar-for-user-${userId}`;

const NavLink = ({ item, isMobile, onLinkClick }: { item: typeof navItems[0], isMobile: boolean, onLinkClick: (href: string) => void }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;

  const link = (
    <Link
      href={item.href}
      onClick={() => onLinkClick(item.href)}
      className={cn(
        "flex items-center gap-4 rounded-lg p-3 transition-colors duration-200",
        isActive
          ? "bg-white/20 text-white font-bold shadow-md"
          : "text-white/80 hover:bg-white/10 hover:text-white"
      )}
    >
      <item.icon className="h-5 w-5" />
      <span className="text-sm font-medium">{item.label}</span>
    </Link>
  );

  return isMobile ? <SheetClose asChild>{link}</SheetClose> : link;
};

const UserProfileCard = ({ user, avatarUrl }: { user: UserProfile, avatarUrl?: string }) => (
    <div className="flex items-center gap-4 p-4 border-b border-white/20">
        <Avatar className="h-12 w-12 border-2 border-white/50">
            <AvatarImage src={avatarUrl} alt={user.name} />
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
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    const storedUser = localStorage.getItem('next-trade-logged-in-user');
    if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        if (parsedUser.id) {
            const storedAvatar = localStorage.getItem(getAvatarStorageKey(parsedUser.id));
            if(storedAvatar) {
                setAvatarUrl(storedAvatar);
            }
        }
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
    <div className="flex h-full flex-col bg-gradient-to-br from-indigo-800 via-purple-800 to-pink-800 text-white animate-background-pan bg-[length:200%_200%]">
        <header className="flex items-center justify-between p-4 border-b border-white/20">
            <AnimatedLogo />
        </header>

        <UserProfileCard user={user} avatarUrl={avatarUrl} />
      
        <nav className="flex-grow space-y-2 p-4 overflow-y-auto">
          {navItems.map((item) => <NavLink key={item.href} item={item} isMobile={isMobile} onLinkClick={onLinkClick} />)}
        </nav>

        <div className="mt-auto p-4 border-t border-white/20">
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
