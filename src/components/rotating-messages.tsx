
"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Megaphone } from "lucide-react";

const messages = [
  "Rahil just added $10,000 to his wallet.",
  "Jone completed a $7,500 investment.",
  "Samantha from Canada joined the Premium plan.",
  "New withdrawal of $5,000 processed for user CryptoKing.",
  "David just earned a $500 referral bonus.",
  "An investor from the UK just deposited $50,000."
];

export function RotatingMessages() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  return (
    <Card className="bg-card/60 backdrop-blur-sm shadow-lg rounded-2xl border-none overflow-hidden">
        <Carousel
            plugins={[plugin.current]}
            className="w-full"
            opts={{
                align: "start",
                loop: true,
            }}
        >
            <CarouselContent>
            {messages.map((message, index) => (
                <CarouselItem key={index}>
                    <div className="p-3">
                        <div className="flex items-center gap-3">
                            <Megaphone className="h-5 w-5 text-primary"/>
                            <p className="text-sm font-medium text-foreground">{message}</p>
                        </div>
                    </div>
                </CarouselItem>
            ))}
            </CarouselContent>
        </Carousel>
    </Card>
  );
}
