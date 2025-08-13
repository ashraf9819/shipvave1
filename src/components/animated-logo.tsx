
"use client";

import { cn } from '@/lib/utils';
import { Ship } from 'lucide-react';
import { Logo } from './logo';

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
      <Logo className='text-white' />
      <p className="text-muted-foreground animate-pulse">Loading...</p>
    </div>
  );
}
