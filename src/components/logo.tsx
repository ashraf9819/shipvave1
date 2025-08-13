
import { cn } from '@/lib/utils';
import { Ship } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
        <Ship className="h-8 w-8 text-primary" />
      <h1 className={cn("text-xl font-bold text-foreground whitespace-nowrap", className)}>
        SHIPVAVE
      </h1>
    </div>
  );
}
