
"use client";

import * as React from "react";
import {
  Archive,
  Eye,
  MailCheck,
  UserX,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { collection, onSnapshot, query, where, writeBatch, doc, updateDoc, addDoc, orderBy } from "firebase/firestore";


import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Mail, MailData } from "@/lib/types";
import { MailView } from "@/components/dashboard/mail-view";
import { MailList } from "@/components/dashboard/mail-list";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { db } from "@/lib/firebase";

const initialMailsForNewUser: Omit<MailData, 'userId'>[] = [
    {
    from: {
      name: 'GitHub',
      email: 'noreply@github.com',
      avatar:
        'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
    },
    subject: '[your-repo] A new issue was created',
    body: `
      <p>Hey there,</p>
      <p>A new issue has been created in your repository <strong>your-repo</strong>.</p>
      <p><strong>Issue #123: Fix for the authentication flow</strong></p>
      <p>A user reported a bug in the login page. Here is the code snippet they provided:</p>
      <pre><code class="language-javascript">
const handleLogin = (e) => {
  e.preventDefault();
  // The logic is missing here
  console.log('User trying to log in');
}
      </code></pre>
      <p>Please take a look when you have a moment.</p>
      <p>Best,<br/>The GitHub Team</p>
    `,
    date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    from: {
      name: 'Vercel',
      email: 'team@vercel.com',
      avatar:
        'https://assets.vercel.com/image/upload/front/favicon/vercel/vercel-icon.png',
    },
    subject: 'Deployment Successful: emailwise-app',
    body: `
      <p>Congratulations!</p>
      <p>Your project <strong>emailwise-app</strong> has been deployed successfully.</p>
      <p>You can view the deployment at: <a href="#">https://emailwise-app.vercel.app</a></p>
      <p>Here is a quick start guide for your Next.js app:</p>
      <pre><code class="language-bash">
# Install dependencies
npm install

# Run development server
npm run dev
      </code></pre>
      <p>Thank you for using Vercel.</p>
    `,
    date: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    from: {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      avatar: 'https://i.pravatar.cc/150?u=alice@example.com',
    },
    subject: 'Meeting notes from today',
    body: `
      <p>Hi Team,</p>
      <p>Here are the notes from our meeting today. The main takeaway was to focus on improving user engagement for Q3.</p>
      <p>Let me know if I missed anything.</p>
      <p>Thanks,</p>
      <p>Alice</p>
    `,
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: true,
  }
];

export default function DashboardPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [mails, setMails] = React.useState<Mail[] | null>(null);
  const [selectedMail, setSelectedMail] = React.useState<Mail | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [isFirstLoad, setIsFirstLoad] = React.useState(true);


  React.useEffect(() => {
    if (!user) return;
  
    const q = query(
      collection(db, "mails"), 
      where("userId", "==", user.uid),
      orderBy("date", "desc")
    );
  
    const unsubscribe = onSnapshot(q, async (querySnapshot) => {
      // isFirstLoad is used to check if this is the very first time the component loads for this user session.
      // querySnapshot.metadata.hasPendingWrites is true for local changes, so we wait for server data.
      if (isFirstLoad && !querySnapshot.metadata.hasPendingWrites) {
        setIsFirstLoad(false);
        if (querySnapshot.empty) {
          // If the user has no emails, populate their inbox with initial data.
          const batch = writeBatch(db);
          initialMailsForNewUser.forEach(mail => {
            const newMailRef = doc(collection(db, "mails"));
            batch.set(newMailRef, { ...mail, userId: user.uid });
          });
          await batch.commit();
          // The onSnapshot listener will then be automatically triggered again by Firestore with the new data.
        } else {
           const userMails = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Mail));
           setMails(userMails);
           setLoading(false);
        }
      } else if (!querySnapshot.metadata.hasPendingWrites) {
        // Subsequent updates from Firestore
        const userMails = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Mail));
        setMails(userMails);
        setLoading(false);
      }
    }, (err) => {
      console.error("Failed to fetch mails:", err);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load emails.",
      });
      setMails([]);
      setLoading(false);
    });
  
    return () => unsubscribe();
  }, [user, toast, isFirstLoad]);


  const handleMarkAsRead = async (id: string) => {
    if (!user) return;
    try {
      const mailRef = doc(db, "mails", id);
      await updateDoc(mailRef, { read: true });

      // No need to manually update state, onSnapshot will do it.
      toast({
        title: "Email marked as read",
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

  const handleCheckForMail = async () => {
    if (!user) return;
    toast({ title: "Checking for mail..." });
    try {
      // In a real app this would check an external source
      // For this demo, we'll just add a new random-ish email
      const newMailData = {
        from: {
          name: 'Slack',
          email: 'feedback@slack.com',
          avatar: 'https://a.slack-edge.com/80588/marketing/img/meta/slack_hash_256.png',
        },
        subject: 'You have a new mention',
        body: `
          <p>Hi,</p>
          <p>You were mentioned in the #general channel by a colleague.</p>
          <p>Thanks,<br/>The Slack Team</p>
        `,
        date: new Date().toISOString(),
        read: false,
        userId: user.uid,
      };

      const addedDoc = await addDoc(collection(db, "mails"), newMailData);
      
      const newMail = { ...newMailData, id: addedDoc.id };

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

    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not check for new mail.",
      });
    }
  };

  const formattedMails = React.useMemo(() => {
    if (mails === null) return null;
    return mails.map(mail => ({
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
        {formattedMails && formattedMails.length > 0 && (
          <MailList
            mails={formattedMails}
            onSelectMail={(mail) => {
              const originalMail = mails?.find(m => m.id === mail.id);
              if (originalMail) setSelectedMail(originalMail);
            }}
            onMarkAsRead={handleMarkAsRead}
          />
        )}
        {mails?.length === 0 && (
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
