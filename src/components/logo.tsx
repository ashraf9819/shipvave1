import { BriefcaseBusiness } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-primary">
            <path d="M12 2L1 9l4 2.18v6.32l7 4.5 7-4.5v-6.32L23 9l-11-7zm-7.01 9.32L12 15.69l7.01-4.37-4.01-2.18-3 1.8-3-1.8-4.01 2.18z"/>
        </svg>
      <h1 className={cn("text-xl font-bold text-foreground whitespace-nowrap", className)}>
        NexTrade
      </h1>
    </div>
  );
}
