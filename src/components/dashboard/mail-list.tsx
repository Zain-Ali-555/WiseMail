"use client";

import { cn } from "@/lib/utils";
import type { Mail } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MailCheck } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface MailListProps {
  mails: (Mail & { date: string })[];
  onSelectMail: (mail: Mail) => void;
  onMarkAsRead: (id: string) => void;
}

export function MailList({ mails, onSelectMail, onMarkAsRead }: MailListProps) {
  return (
    <div className="flex flex-col gap-3">
      <TooltipProvider>
        {mails.map((mail) => (
          <div
            key={mail.id}
            onClick={() => onSelectMail(mail)}
            className={cn(
              "flex cursor-pointer flex-col items-start gap-2 rounded-lg border p-4 text-left text-sm transition-all hover:bg-accent/50",
              !mail.read ? "bg-card" : "bg-muted/50 text-muted-foreground"
            )}
          >
            <div className="flex w-full items-center">
              <div className="flex items-center gap-4">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={mail.from.avatar} alt={mail.from.name} data-ai-hint="company logo"/>
                  <AvatarFallback>
                    {mail.from.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p
                    className={cn(
                      "font-semibold",
                      !mail.read && "text-foreground"
                    )}
                  >
                    {mail.from.name}
                  </p>
                  <p className="line-clamp-1 text-xs">{mail.subject}</p>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <p
                  className={cn(
                    "whitespace-nowrap text-xs",
                    !mail.read ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {mail.date}
                </p>
                {!mail.read && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMarkAsRead(mail.id);
                        }}
                      >
                        <MailCheck className="h-4 w-4" />
                        <span className="sr-only">Mark as Read</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Mark as Read</TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>
          </div>
        ))}
      </TooltipProvider>
    </div>
  );
}
