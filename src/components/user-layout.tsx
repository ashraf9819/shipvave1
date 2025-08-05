import { BottomNav } from "./bottom-nav";
import { Logo } from "./logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-background/80 backdrop-blur-sm border-b">
        <Logo />
        <Avatar>
            <AvatarImage src="https://placehold.co/100x100.png" alt="User" data-ai-hint="person" />
            <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </header>
      <main className="flex-1 p-4 pb-20">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
