
"use client";

import { useEffect, useCallback, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const ContentProtector = ({ children }: { children: React.ReactNode }) => {
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleContextMenu = useCallback((e: MouseEvent) => {
    e.preventDefault();
    toast({
        variant: "destructive",
        title: "Action Disabled",
        description: "Right-clicking is not allowed on this page.",
    });
  }, [toast]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Block DevTools shortcuts
    if (
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
      (e.metaKey && e.altKey && ['I', 'J', 'C'].includes(e.key.toUpperCase()))
    ) {
      e.preventDefault();
      toast({
          variant: "destructive",
          title: "Access Denied",
          description: "Developer tools are not allowed.",
      });
    }

    // Block PrintScreen
    if (e.key === 'PrintScreen') {
        e.preventDefault();
        navigator.clipboard.writeText('').catch(err => console.error("Could not clear clipboard:", err));
        toast({
            variant: "destructive",
            title: "Action Disabled",
            description: "Screenshots are not allowed.",
        });
    }

    // Block Ctrl+C (Copy), Ctrl+X (Cut), Ctrl+P (Print)
    if (e.ctrlKey && ['C', 'X', 'P'].includes(e.key.toUpperCase())) {
        e.preventDefault();
        toast({
            variant: "destructive",
            title: "Action Disabled",
            description: "This action is not permitted.",
        });
    }
    
  }, [toast]);
  
  const handleCopy = useCallback((e: ClipboardEvent) => {
    e.preventDefault();
    toast({
        variant: "destructive",
        title: "Action Disabled",
        description: "Copying content is not allowed.",
    });
  }, [toast]);

  const handleBlur = useCallback(() => {
    document.body.classList.add('blurred-on-unfocus');
  }, []);

  const handleFocus = useCallback(() => {
    document.body.classList.remove('blurred-on-unfocus');
  }, []);

  useEffect(() => {
    if (!isClient) return;

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('copy', handleCopy);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('copy', handleCopy);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      handleFocus(); // Ensure blur is removed on component unmount
    };
  }, [isClient, handleContextMenu, handleKeyDown, handleCopy, handleBlur, handleFocus]);

  if (!isClient) {
    return <>{children}</>;
  }

  return (
    <>
      <style jsx global>{`
        body.no-select {
          -webkit-user-select: none; /* Safari */
          -ms-user-select: none; /* IE 10+ */
          user-select: none; /* Standard syntax */
          -webkit-touch-callout: none; /* iOS Safari */
        }
        @media print {
            body * {
                visibility: hidden;
            }
            .no-print, .no-print * {
                visibility: hidden;
            }
            .print-container, .print-container * {
                visibility: visible;
            }
            .print-container {
                position: absolute;
                left: 0;
                top: 0;
            }
        }
        body.blurred-on-unfocus {
            filter: blur(5px);
            transition: filter 0.2s ease-in-out;
        }
      `}</style>
      <div className="no-select">{children}</div>
    </>
  );
};

export default ContentProtector;
