
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Wrench, Annoyed } from 'lucide-react';

export default function MaintenancePage() {
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      const isMaintenanceMode = localStorage.getItem('next-trade-maintenance-mode') === 'true';
      if (!isMaintenanceMode) {
        router.replace('/dashboard');
      }
    }, 2000); // Check every 2 seconds

    return () => clearInterval(interval);
  }, [router]);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gray-900 text-white p-4 text-center">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-lighten filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-lighten filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 -left-20 w-80 h-80 bg-pink-500 rounded-full mix-blend-lighten filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative mb-8">
            <Wrench className="h-24 w-24 text-blue-400 animate-pulse" />
            <Annoyed className="absolute h-10 w-10 text-yellow-300 -top-2 -right-2 animate-bounce"/>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
          Under Maintenance
        </h1>
        <p className="text-lg text-gray-300 max-w-md mb-2">
          We apologize for the inconvenience, but we are currently performing some maintenance to make things more beautiful.
        </p>
         <p className="text-lg text-gray-300 max-w-md">
          We'll be back soon!
        </p>
      </div>
    </main>
  );
}

    