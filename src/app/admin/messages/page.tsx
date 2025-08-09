
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const MESSAGE_STORAGE_KEY = 'next-trade-rotating-messages';

interface Message {
  id: number;
  content: string;
}

const defaultMessages: Message[] = [
  { id: 1, content: "Rahil just added $10,000 to his wallet." },
  { id: 2, content: "Jone completed a $7,500 investment." },
  { id: 3, content: "Samantha from Canada joined the Premium plan." },
  { id: 4, content: "New withdrawal of $5,000 processed for user CryptoKing." },
  { id: 5, content: "David just earned a $500 referral bonus." },
  { id: 6, content: "An investor from the UK just deposited $50,000." }
];


export default function MessagesPage() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem(MESSAGE_STORAGE_KEY);
      if (storedMessages) {
        const parsed = JSON.parse(storedMessages);
        if(Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed);
        } else {
             setMessages(defaultMessages);
             localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(defaultMessages));
        }
      } else {
        setMessages(defaultMessages);
        localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(defaultMessages));
      }
    } catch (error) {
        console.error("Failed to load messages:", error);
        setMessages(defaultMessages);
    }
  }, []);

  const handleAddMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Message content cannot be empty.',
      });
      return;
    }

    const newId = messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1;
    const messageToAdd: Message = { id: newId, content: newMessage };

    const updatedMessages = [...messages, messageToAdd];
    setMessages(updatedMessages);
    localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(updatedMessages));
    setNewMessage('');
    toast({
      title: 'Message Added',
      description: 'The new rotating message has been saved.',
    });
  };

  const handleDeleteMessage = (id: number) => {
    const updatedMessages = messages.filter(m => m.id !== id);
    setMessages(updatedMessages);
    localStorage.setItem(MESSAGE_STORAGE_KEY, JSON.stringify(updatedMessages));
    toast({
      variant: 'destructive',
      title: 'Message Deleted',
      description: 'The message has been removed.',
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Manage Rotating Messages</h1>

      <Card>
        <CardHeader>
          <CardTitle>Add a New Message</CardTitle>
          <CardDescription>
            This message will be added to the rotating banner on the user dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddMessage} className="flex items-center gap-4">
            <Input
              placeholder="E.g., 'A new user from Germany just invested $25,000'"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="h-12"
            />
            <Button type="submit" size="lg">
              <Plus className="mr-2 h-4 w-4" /> Add
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Messages</CardTitle>
          <CardDescription>
            This is the list of messages currently being displayed to users.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {messages.length > 0 ? (
            <div className="space-y-3">
              {messages.map((message) => (
                <div key={message.id} className="flex items-center justify-between gap-4 p-3 rounded-lg border bg-muted/50">
                  <p className="text-sm">{message.content}</p>
                   <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete this message from the rotating banner.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteMessage(message.id)}>
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No messages found. Add one using the form above.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
