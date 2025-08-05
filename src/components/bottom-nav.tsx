"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Landmark, Wallet, Settings, User, LogOut, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "./ui/button";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/deposit", icon: Landmark, label: "Deposit" },
  { href: "/wallet", icon: Wallet, label: "Wallet" },
];

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-10 bg-card border-t">
      <nav className="grid grid-cols-4 items-center justify-items-center h-16">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 text-sm font-medium transition-colors",
              pathname === item.href ? "text-primary" : "text-muted-foreground hover:text-primary"
            )}
          >
            <item.icon className="h-6 w-6" />
            <span>{item.label}</span>
          </Link>
        ))}
        <Sheet>
          <SheetTrigger asChild>
            <button className="flex flex-col items-center justify-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary">
              <Settings className="h-6 w-6" />
              <span>Settings</span>
            </button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Settings</SheetTitle>
            </SheetHeader>
            <div className="py-4 space-y-2">
                <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => router.push('/profile')}>
                    <User className="h-5 w-5" /> Profile
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => router.push('/dashboard')}>
                    <Users className="h-5 w-5" /> Referral
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive" onClick={() => router.push('/login')}>
                    <LogOut className="h-5 w-5" /> Log out
                </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </footer>
  );
}
