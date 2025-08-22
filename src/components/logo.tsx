import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        className="h-10 w-10"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#0A4D8C', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#032a4d', stopOpacity: 1 }} />
          </linearGradient>
          <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#C0C0C0', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#808080', stopOpacity: 1 }} />
          </linearGradient>
          <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#0A4D8C', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#1a75d2', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <path
          d="M 95,50 A 45,45 0 1 1 5,50 A 45,45 0 0 1 95,50 Z"
          fill="none"
          stroke="url(#grad3)"
          strokeWidth="4"
        />
        <path
          d="M 85,50 C 85,30 70,20 50,15 C 30,10 15,20 15,40 C 15,60 35,55 45,70 L 65,50 L 80,60 L 85,40 Z"
          fill="url(#grad1)"
        />
        <path
          d="M 50,10 L 70,55 L 50,75 Z"
          fill="url(#grad2)"
        />
        <path
          d="M 50,10 L 30,55 L 50,75 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 10,80 Q 30,70 50,80 Q 70,90 90,80"
          fill="none"
          stroke="url(#grad1)"
          strokeWidth="5"
        />
        <path
          d="M 15,85 Q 35,75 50,85 Q 65,95 85,85"
          fill="none"
          stroke="url(#grad1)"
          strokeWidth="3"
        />
      </svg>
      <h1 className={cn("text-xl font-bold text-foreground whitespace-nowrap", className)}>
        SHIPVAVE
      </h1>
    </div>
  );
}
