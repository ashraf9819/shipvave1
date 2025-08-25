
"use client";

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';

const logos = [
  { name: 'Nike', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/nike.svg' },
  { name: 'Figma', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/figma.svg' },
  { name: 'Riot Games', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/riot-games.svg' },
  { name: 'Google', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/google.svg' },
  { name: 'Amazon', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/amazon.svg' },
  { name: 'Microsoft', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/microsoft.svg' },
  { name: 'Apple', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/apple.svg' },
  { name: 'Samsung', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/samsung.svg' },
  { name: 'Intel', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/intel.svg' },
  { name: 'Stack Overflow', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/stack-overflow.svg' },
  { name: 'Kubernetes', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/kubernetes.svg' },
  { name: 'Unilever', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/unilever.svg' },
  { name: 'Novan', src: 'https://raw.githubusercontent.com/ashraf9819/shipvave-assets/main/logos/novan.svg' },
];


export function LogoCarousel() {
  return (
    <div className="relative overflow-hidden w-full max-w-6xl mx-auto">
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(to right, #1f2937 0%, rgba(31, 41, 55, 0) 10%, rgba(31, 41, 55, 0) 90%, #1f2937 100%)',
        }}
      />
      <div className="flex animate-scroll hover:pause">
        {[...logos, ...logos].map((logo, index) => (
          <div key={index} className="flex-shrink-0 mx-8 flex items-center justify-center" style={{ width: '160px' }}>
            <Image
              src={logo.src}
              alt={logo.name}
              width={100}
              height={40}
              className="object-contain filter grayscale brightness-0 invert"
            />
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .hover\\:pause:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
