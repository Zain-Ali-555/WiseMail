"use client";

import * as React from "react";
import {
  AlertTriangle,
  Archive,
  Eye,
  MailCheck,
  UserX,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { mails as initialMails } from "@/lib/mock-data";
import type { Mail } from "@/lib/types";
import { MailView } from "@/components/dashboard/mail-view";
import { MailList } from "@/components/dashboard/mail-list";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  const { toast } = useToast();
  const [mails, setMails] = React.useState<Mail[]>(
    initialMails.slice(0, 3)
  );
  const [unreadMails, setUnreadMails] = React.useState<Mail[]>(
    initialMails.slice(3)
  );
  const [selectedMail, setSelectedMail] = React.useState<Mail | null>(null);

  const handleMarkAsRead = (id: string) => {
    setMails((prevMails) =>
      prevMails.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
    toast({
      title: "Email marked as read",
      description: "The conversation has been moved to your read items.",
    });
  };

  const handleUnsubscribe = (mail: Mail) => {
    toast({
      title: "Unsubscribed",
      description: `You will no longer receive emails from ${mail.from.name}.`,
    });
  };

  const handleCheckForMail = () => {
    if (unreadMails.length === 0) {
      toast({
        variant: "destructive",
        title: "No new mail",
        description: "Your inbox is up to date.",
      });
      return;
    }

    const newMail = unreadMails[0];
    setUnreadMails((prev) => prev.slice(1));
    setMails((prev) => [newMail, ...prev]);

    toast({
      duration: 10000,
      description: (
        <div className="w-full">
          <p className="font-semibold">New mail from {newMail.from.name}</p>
          <p className="text-sm text-muted-foreground">{newMail.subject}</p>
          <div className="mt-4 flex gap-2">
            <Button size="sm" onClick={() => setSelectedMail(newMail)}>
              <Eye className="mr-2 h-4 w-4" /> View
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => handleMarkAsRead(newMail.id)}
            >
              <MailCheck className="mr-2 h-4 w-4" /> Mark as Read
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleUnsubscribe(newMail)}
            >
              <UserX className="mr-2 h-4 w-4" /> Unsubscribe
            </Button>
          </div>
        </div>
      ),
    });
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b p-4">
        <h1 className="text-2xl font-bold">Inbox</h1>
        <Button onClick={handleCheckForMail}>Check for new mail</Button>
      </header>
      <div className="flex-1 overflow-y-auto p-4">
        <MailList
          mails={mails}
          onSelectMail={setSelectedMail}
          onMarkAsRead={handleMarkAsRead}
        />
        {mails.length === 0 && (
          <div className="flex h-full items-center justify-center">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <CardTitle className="flex items-center justify-center gap-2 text-xl">
                        <Archive /> Your inbox is empty
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        Click "Check for new mail" to fetch your emails.
                    </p>
                </CardContent>
            </Card>
          </div>
        )}
      </div>
      {selectedMail && (
        <MailView
          mail={selectedMail}
          open={!!selectedMail}
          onOpenChange={(isOpen) => {
            if (!isOpen) {
              setSelectedMail(null);
            }
          }}
          onMarkAsRead={handleMarkAsRead}
          onUnsubscribe={handleUnsubscribe}
        />
      )}
    </div>
  );
}
