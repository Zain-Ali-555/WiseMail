
"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Mail } from "@/lib/types";
import { extractAndDisplayCodeSnippets } from "@/ai/flows/extract-and-display-code-snippets";
import { summarizeEmailContent } from "@/ai/flows/summarize-email-content";
import { CodeBlock } from "./code-block";
import { Skeleton } from "../ui/skeleton";
import { Button } from "../ui/button";
import { MailCheck, UserX, Sparkles, Loader } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface MailViewProps extends React.ComponentProps<typeof Dialog> {
  mail: Mail & { date: string };
  onMarkAsRead: (id: string) => void;
  onUnsubscribe: (mail: Mail) => void;
}

export function MailView({ mail, onMarkAsRead, onUnsubscribe, ...props }: MailViewProps) {
  const { toast } = useToast();
  const [loadingSnippets, setLoadingSnippets] = React.useState(true);
  const [codeSnippets, setCodeSnippets] = React.useState<string[]>([]);
  const [loadingSummary, setLoadingSummary] = React.useState(false);

  React.useEffect(() => {
    if (props.open && mail) {
      setLoadingSnippets(true);
      extractAndDisplayCodeSnippets({ emailBody: mail.body })
        .then((result) => {
          setCodeSnippets(result.codeSnippets);
        })
        .catch(console.error)
        .finally(() => setLoadingSnippets(false));
    }
  }, [props.open, mail]);
  
  React.useEffect(() => {
    if (props.open && mail && !mail.read) {
      onMarkAsRead(mail.id);
    }
  }, [props.open, mail, onMarkAsRead]);

  const handleSummarize = async () => {
    setLoadingSummary(true);
    try {
      const result = await summarizeEmailContent({ emailContent: mail.body });
      toast({
        title: "Email Summary",
        description: result.summary,
        duration: 15000,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Summarization Failed",
        description: "Could not generate a summary for this email.",
      });
    } finally {
      setLoadingSummary(false);
    }
  };


  return (
    <Dialog {...props}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
        <DialogHeader className="pr-12">
          <DialogTitle className="text-2xl">{mail.subject}</DialogTitle>
          <DialogDescription className="text-base">{mail.date}</DialogDescription>
        </DialogHeader>
        <Separator />
        <div className="flex items-center space-x-4 py-4">
          <Avatar>
            <AvatarImage src={mail.from.avatar} alt={mail.from.name} data-ai-hint="company logo"/>
            <AvatarFallback>{mail.from.name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="grid gap-1">
            <p className="font-semibold">{mail.from.name}</p>
            <p className="text-sm text-muted-foreground">{mail.from.email}</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto prose prose-sm dark:prose-invert max-w-none">
          <div dangerouslySetInnerHTML={{ __html: mail.body }} />
        </div>
        
        {(loadingSnippets || codeSnippets.length > 0) && (
          <>
            <Separator />
            <div className="py-4">
              <h3 className="mb-4 text-lg font-semibold">Code Snippets</h3>
              {loadingSnippets ? (
                <div className="space-y-4">
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-16 w-full" />
                </div>
              ) : (
                <div className="space-y-4 max-h-48 overflow-auto">
                  {codeSnippets.map((snippet, index) => (
                    <CodeBlock key={index} code={snippet} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
        
        <Separator />
        <div className="py-4 flex gap-2 flex-wrap">
            <Button variant="secondary" onClick={handleSummarize} disabled={loadingSummary}>
                {loadingSummary ? <Loader className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                Summarize
            </Button>
            {!mail.read && <Button variant="secondary" onClick={() => onMarkAsRead(mail.id)}>
                <MailCheck className="mr-2" /> Mark as Read
            </Button>}
            <Button variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => onUnsubscribe(mail)}>
                <UserX className="mr-2" /> Unsubscribe
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
