"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  ScrollArea,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Textarea,
} from "@athlon/ui";

import {
  Send,
  Paperclip,
  Bot,
  Calendar,
  User,
  DotIcon,
  TicketIcon,
} from "lucide-react";
import { GetTicketDetails, GetCommentDetails } from "@athlon/types";
import TimeAgo from "../../utils/past.time.calculator";
import { apiClient } from "../../providers.tanstack";
import { useQueryClient } from "@tanstack/react-query";

type TicketViewSheetProps = {
  ticket: GetTicketDetails;
  comments: GetCommentDetails[];
  trigger: React.ReactNode;
  open: boolean;
  setOpen: (
    (open: boolean) => void
  );
};

export default function TicketViewSheet({
  ticket,
  comments,
  trigger,
  open,
  setOpen
}: TicketViewSheetProps) {
  const [message, setMessage] = useState("");
  // const [isOpen, setIsOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const queryClient = useQueryClient();

  const { mutateAsync: createCommentMutation } =
    apiClient.comment.addComment.useMutation({
      onSuccess: () => {
        console.log("Comment added successfully");
      },
    });

  const [commentsState, setCommentsState] = useState<GetCommentDetails[]>(comments);

  const safeTicketId =
    typeof ticket?.id === "number"
      ? ticket.id
      : typeof (ticket as any)?.ticketId === "number"
        ? (ticket as any).ticketId
        : undefined;
  // Sample chat messages
  const chatMessages = commentsState
    .filter((c) => Number(c.ticket_id) === Number(safeTicketId))
    .map((c) => ({
      id: c.id,
      type: c.author_role === "root" ? "root" : c.author_role === "admin" ? "admin" : "user",
      sender: c.author_name,
      message: c.content,
      timestamp: c.created_at,
      avatar: null,
    }));

  const handleSendMessage = async () => {
    if (message.trim() && !isSending) {
      setIsSending(true);
      try {
        if (!safeTicketId) {
          throw new Error("Ticket ID is undefined");
        }
        // Optimistically add the comment to local state
        const newComment: GetCommentDetails = {
          user_id: ticket.user_id ?? 0, // Provide a default value or handle undefined
          is_deleted: false,
          ticket_id: safeTicketId,
          content: message.trim(),
          isInitial: false,
          author_name: "You", // or get from context if available
          author_role: "user", // or get from context if available
          created_at: new Date().toISOString(),
          // ...add any other required fields with defaults
        };
        setCommentsState((prev) => [...prev, newComment]);

        await createCommentMutation({
          ticketId: safeTicketId,
          content: message.trim(),
          isInitial: false,
        });
        // Optionally, revalidate comments from server here if needed
        queryClient.invalidateQueries({ queryKey: ["commentAdded"] });
        setMessage("");
        setAttachedFiles([]);
      } catch (error) {
        console.error("Failed to send message:", error);
      } finally {
        setIsSending(false);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestAIAssistance = () => {
    alert(
      "AI Assistant will analyze this conversation and suggest solutions..."
    );
  };

  // Keep commentsState in sync if comments prop changes (e.g. on modal open)
  useEffect(() => {
    setCommentsState(comments);
  }, [comments]);

  useEffect(() => {
    if (open && scrollAreaRef.current) {
      setTimeout(() => {
        if (scrollAreaRef.current) {
          const scrollContainer = scrollAreaRef.current.querySelector(
            "[data-radix-scroll-area-viewport]"
          );
          if (scrollContainer) {
            scrollContainer.scrollTop = scrollContainer.scrollHeight;
          }
        }
      }, 100);
    }
  }, [open, commentsState]);

  if (!safeTicketId) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="w-full sm:max-w-2xl p-6">
          <div className="space-y-3">
            <div className="h-6 w-40 bg-muted animate-pulse rounded" />
            <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />
            <div className="h-4 w-1/2 bg-muted animate-pulse rounded" />
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div className="">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          {trigger ?? (
            <Button onClick={() => setOpen(true)}>View Details</Button>
          )}
        </SheetTrigger>

        <SheetContent className="w-full sm:max-w-2xl p-6 flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="p-6 pb-4 border-b">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <SheetTitle className="text-xl font-semibold mb-2">
                  {ticket.title}
                </SheetTitle>
                <div className="text-sm flex gap-2 items-center  text-muted-foreground">
                  <TicketIcon className="text-orange-300" /> {ticket.ticketNumber}
                </div>
              </div>
            </div>
          </SheetHeader>

          {/* Ticket Details */}
          <div className="px-6 pb-4 border-b">
            <div className="text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">
                  {ticket.created_at}
                </span>
                {/* <span className="font-medium">{formatDate(ticketData.dateCreated)}</span> */}
              </div>

              <div className="flex items-center gap-1 my-3">
                <User className="w-4 h-4 text-muted-foreground mr-1" />
                <span className="font-medium capitalize">
                  {ticket.assigned_to}
                </span>
                <DotIcon />
                <span className="text-muted-foreground">
                  {<TimeAgo dateInput={ticket.assigned_at} />}
                </span>
              </div>

              <div className="flex items-center gap-2 mt-3">
                <span className="border border-green-300 bg-green-50 text-green-700 rounded-md px-2 py-1">
                  {ticket.status}
                </span>
                <span className="border border-blue-300 bg-blue-50 text-blue-700 rounded-md px-2 py-1">
                  {ticket.priority}
                </span>
              </div>
            </div>
          </div>

          {/* AI Assistance Button */}
          <div className="px-4 pb-4 border-b">
            <Button
              onClick={suggestAIAssistance}
              variant="outline"
              className="w-full bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-blue-200 dark:border-blue-800 hover:from-blue-100 hover:to-purple-100 dark:hover:from-blue-900 dark:hover:to-purple-900"
            >
              <Bot className="w-4 h-4 mr-2" />
              Get AI Assistance
            </Button>
          </div>

          {/* Chat Messages - Scrollable Area */}
          <div className="flex-1 min-h-0">
            <ScrollArea className="h-full" ref={scrollAreaRef}>
              <div className="p-4 space-y-4">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${msg.type === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarImage />
                      <AvatarFallback
                        className={
                          msg.type === "user"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700 text-[0.8rem]"
                        }
                      >
                        {msg.sender
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div
                      className={`flex flex-col max-w-[70%] ${msg.type === "user" ? "items-end" : "items-start"}`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">
                          {msg.sender}
                        </span>
                        <span className="text-xs text-muted-foreground"></span>
                      </div>

                      <div
                        className={`rounded-lg p-3 ${msg.type === "user"
                          ? "bg-green-500 text-white rounded-br-sm"
                          : "bg-gray-100 dark:bg-gray-800 rounded-bl-sm"
                          }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Message Input */}
          <div className="p-4 border-t">
            <div className="space-y-3">
              <Textarea
                ref={textareaRef}
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                className="min-h-[80px] resize-none"
              />

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Paperclip className="w-4 h-4 mr-2" />
                    Attach
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setMessage("")}
                  >
                    Clear
                  </Button>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                    size="sm"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
