
"use client";

import { cn } from '@/lib/utils';
import { Ship } from 'lucide-react';

export function AnimatedLogo() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
       <style>
        {`
          @keyframes bobbing {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
            100% { transform: translateY(0px); }
          }
          .ship-animation {
            animation: bobbing 2s ease-in-out infinite;
          }
        `}
      </style>
      <div className="flex items-center gap-3">
        <Ship className="h-12 w-12 text-primary ship-animation" />
        <h1 className="text-3xl font-bold text-foreground whitespace-nowrap">
            SHIPVAVE
        </h1>
      </div>
      <p className="text-muted-foreground animate-pulse">Loading...</p>
    </div>
  );
}
