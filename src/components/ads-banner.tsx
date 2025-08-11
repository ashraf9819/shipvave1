
"use client";

import * as React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const dummyAds = [
  {
    image: "https://placehold.co/800x200.png",
    hint: "investment chart",
    title: "Invest Today, Secure Tomorrow!",
    description: "Start your investment journey with us and watch your wealth grow. Safe, secure, and profitable.",
  },
  {
    image: "https://placehold.co/800x200.png",
    hint: "secure transaction",
    title: "Seamless & Secure Transfers",
    description: "Transfer funds to anyone, anywhere, with just a few clicks. Our platform ensures your transactions are always safe.",
  },
  {
    image: "https://placehold.co/800x200.png",
    hint: "fast withdrawal",
    title: "Instant Withdrawals",
    description: "Get your profits when you need them. Our withdrawal process is fast, easy, and reliable.",
  },
   {
    image: "https://placehold.co/800x200.png",
    hint: "easy deposit",
    title: "Easy Deposit Options",
    description: "Fund your account hassle-free with our multiple deposit methods. Start trading in minutes.",
  },
];

export function AdsBanner() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);
  
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <Card className="bg-card/60 backdrop-blur-sm shadow-lg rounded-2xl border-none overflow-hidden">
      <CardContent className="p-0">
        <Carousel
          setApi={setApi}
          plugins={[plugin.current]}
          className="w-full"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {dummyAds.map((ad, index) => (
              <CarouselItem key={index}>
                <div className="relative h-48">
                  <Image
                    src={ad.image}
                    alt={ad.title}
                    fill
                    className="object-cover"
                    data-ai-hint={ad.hint}
                  />
                  <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center p-4">
                    <h3 className="text-xl font-bold text-white">{ad.title}</h3>
                    <p className="text-sm text-white/80 mt-2">{ad.description}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="flex justify-center gap-2 py-2">
            {dummyAds.map((_, i) => (
                <button
                    key={i}
                    onClick={() => api?.scrollTo(i)}
                    className={`h-2 w-2 rounded-full ${i === current - 1 ? "bg-primary" : "bg-muted"}`}
                    aria-label={`Go to slide ${i + 1}`}
                />
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
