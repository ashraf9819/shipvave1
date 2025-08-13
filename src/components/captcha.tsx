
"use client";

import { RefreshCw } from 'lucide-react';
import { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export interface CaptchaRef {
  generateCaptcha: () => void;
}

export const Captcha = forwardRef<CaptchaRef, {}>((props, ref) => {
  const [captcha, setCaptcha] = useState('');

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(result);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  useImperativeHandle(ref, () => ({
    generateCaptcha
  }));

  return (
    <div className="space-y-2">
      <Label htmlFor="captcha-input">Captcha</Label>
      <div className="flex items-center gap-4">
        <div className="w-full flex items-center justify-center bg-gray-700 rounded-md h-10 select-none">
          <span className="text-2xl font-bold tracking-widest font-code text-white italic">{captcha}</span>
        </div>
        <Button variant="ghost" size="icon" onClick={generateCaptcha} type="button" aria-label="Refresh captcha">
          <RefreshCw className="h-5 w-5 text-gray-400" />
        </Button>
      </div>
      <Input id="captcha-input" name="captcha" placeholder="Enter captcha" required className="bg-gray-700 border-gray-600 rounded-full h-12 text-white placeholder-gray-400" />
    </div>
  );
});

Captcha.displayName = "Captcha";
