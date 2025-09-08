"use client";

import * as React from "react";
import {
  AlertTriangle,
  Archive,
  Eye,
  MailCheck,
  UserX,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Mail } from "@/lib/types";
import { MailView } from "@/components/dashboard/mail-view";
import { MailList } from "@/components/dashboard/mail-list";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const { toast } = useToast();
  const [mails, setMails] = React.useState<Mail[] | null>(null);
  const [selectedMail, setSelectedMail] = React.useState<Mail | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    fetch("/api/mails")
      .then((res) => res.json())
      .then((data) => {
        setMails(data.mails);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch mails:", err);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load emails.",
        });
        setMails([]);
        setLoading(false);
      });
  }, [toast]);


  const handleMarkAsRead = async (id: string) => {
    try {
      const response = await fetch(`/api/mails/${id}/read`, { method: 'PATCH' });
      if (!response.ok) throw new Error("Failed to mark as read");
      
      setMails((prevMails) =>
        prevMails?.map((m) => (m.id === id ? { ...m, read: true } : m)) || []
      );
      if (selectedMail?.id === id) {
        setSelectedMail(prev => prev ? {...prev, read: true} : null);
      }
      toast({
        title: "Email marked as read",
        description: "The conversation has been moved to your read items.",
      });
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Error",
        description: "Could not mark email as read.",
      });
    }
  };

  const handleUnsubscribe = (mail: Mail) => {
    toast({
      title: "Unsubscribed",
      description: `You will no longer receive emails from ${mail.from.name}.`,
    });
  };

  const handleCheckForMail = () => {
    toast({
      title: "Checking for mail...",
    });
    fetch("/api/mails/check")
      .then(res => res.json())
      .then(newMail => {
        if (newMail) {
          setMails(prev => [newMail, ...(prev || [])]);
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
        } else {
          toast({
            variant: "destructive",
            title: "No new mail",
            description: "Your inbox is up to date.",
          });
        }
      })
      .catch(() => {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not check for new mail.",
        });
      })
  };

  const formattedMails = React.useMemo(() => {
    return mails?.map(mail => ({
      ...mail,
      date: formatDistanceToNow(new Date(mail.date), { addSuffix: true })
    }))
  }, [mails]);

  if (loading) {
    return (
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between border-b p-4">
          <h1 className="text-2xl font-bold">Inbox</h1>
          <Button disabled>Check for new mail</Button>
        </header>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b p-4">
        <h1 className="text-2xl font-bold">Inbox</h1>
        <Button onClick={handleCheckForMail}>Check for new mail</Button>
      </header>
      <div className="flex-1 overflow-y-auto p-4">
        {formattedMails && (
          <MailList
            mails={formattedMails}
            onSelectMail={(mail) => {
              const originalMail = mails?.find(m => m.id === mail.id);
              if (originalMail) setSelectedMail(originalMail);
            }}
            onMarkAsRead={handleMarkAsRead}
          />
        )}
        {formattedMails?.length === 0 && (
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
          mail={{
            ...selectedMail,
            date: formatDistanceToNow(new Date(selectedMail.date), { addSuffix: true })
          }}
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
