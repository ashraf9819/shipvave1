
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, UserPlus, ArrowRightLeft } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const MESSAGE_STORAGE_KEY = 'next-trade-rotating-messages';
const BANNER_SETTINGS_KEY = 'next-trade-banner-settings';
const DEFAULT_INTERVAL_MS = 600 * 1000; // 10 minutes

interface Message {
    id: number;
    content: string;
}

interface BannerSettings {
    interval: number; // in seconds
}

const getIconForMessage = (message: string) => {
    if (message.includes('deposited')) {
        return <DollarSign className="h-5 w-5 text-green-400" />;
    }
    if (message.includes('join')) {
        return <UserPlus className="h-5 w-5 text-blue-400" />;
    }
    if (message.includes('transferred') || message.includes('withdrawal')) {
        return <ArrowRightLeft className="h-5 w-5 text-yellow-400" />;
    }
    return <DollarSign className="h-5 w-5 text-green-400" />;
};


export function AdsBanner() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [intervalMs, setIntervalMs] = useState(DEFAULT_INTERVAL_MS);

    useEffect(() => {
        try {
            const storedMessages = localStorage.getItem(MESSAGE_STORAGE_KEY);
            if (storedMessages) {
                const parsedMessages = JSON.parse(storedMessages);
                // Get the last 10 messages to keep it relevant
                setMessages(parsedMessages.slice(-10));
            }
            
            const storedSettings = localStorage.getItem(BANNER_SETTINGS_KEY);
            if (storedSettings) {
                const settings: BannerSettings = JSON.parse(storedSettings);
                // convert seconds to milliseconds, with a minimum of 5 seconds
                setIntervalMs(Math.max(settings.interval * 1000, 5000));
            }

        } catch (error) {
            console.error("Failed to parse from localStorage", error);
            setMessages([]);
        }
    }, []);

    useEffect(() => {
        if (messages.length === 0) return;

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % messages.length);
        }, intervalMs);

        return () => clearInterval(interval);
    }, [messages, intervalMs]);

    if (messages.length === 0) {
        return null;
    }
    
    const currentMessage = messages[currentIndex];

    return (
        <Card className="w-64 bg-slate-900/80 backdrop-blur-sm border-slate-700 shadow-lg rounded-xl text-white overflow-hidden">
            <CardContent className="p-3">
                 <AnimatePresence mode="wait">
                    <motion.div
                        key={currentMessage.id}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center gap-3"
                    >
                        {getIconForMessage(currentMessage.content)}
                        <p className="text-xs font-medium leading-tight">
                            {currentMessage.content}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </CardContent>
        </Card>
    );
}
