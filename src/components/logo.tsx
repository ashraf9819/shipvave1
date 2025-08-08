
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-primary">
            <path d="M21.4,11.5l-6-4.5C15.1,6.8,14.8,6.7,14.5,6.7s-0.6,0.1-0.9,0.3l-6,4.5C7.3,11.7,7,12,7,12.4v7.1 c0,0.4,0.2,0.8,0.6,1s0.8,0.2,1.2,0l6-3c0.3-0.2,0.7-0.2,1,0l6,3c0.2,0.1,0.4,0.1,0.6,0.1s0.4-0.1,0.6-0.2s0.6-0.6,0.6-1 v-7.1C22,12,21.7,11.7,21.4,11.5z M15,17.9l-3-1.5l-3,1.5v-3.8l3-2.2l3,2.2V17.9z"/>
            <path d="M12.5,2.1L12.5,2.1C12.4,2,12.2,2,12,2s-0.4,0-0.5,0.1l-10,4C1.2,6.2,1,6.6,1,7v1.5c0,0.4,0.2,0.8,0.6,1l10,5 c0.2,0.1,0.4,0.1,0.5,0.1s0.4,0,0.5-0.1l10-5c0.4-0.2,0.6-0.6,0.6-1V7c0-0.4-0.2-0.8-0.6-1L12.5,2.1z M3.3,7.5l8.2,4.1l-4.7,2.3 L3.3,7.5z M12,14.3L3.8,10.2l8.2-3.3l8.2,3.3L12,14.3z"/>
        </svg>
      <h1 className={cn("text-xl font-bold text-foreground whitespace-nowrap", className)}>
        SHIPVAVE
      </h1>
    </div>
  );
}
