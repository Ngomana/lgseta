"use client";

import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  ScrollArea,
  Separator,
  Textarea,
} from "@athlon/ui";
import { Paperclip } from "lucide-react";
import { useState } from "react";


import { apiClient } from "../../providers.tanstack";

export default function TicketModal() {
  const [open, setOpen] = useState(false);

  const [description, setDescription] = useState("");

  const [attachments, setAttachments] = useState<File[]>([]);

  const suggestionTemplates = [
    {
      label: "I have hardware issues",
      template:
        "My laptop won't turn on, I have tried charging it but nothing happens",
    },
    {
      label: "Software crash",
      template: "The intranet crashes when I try to access it",
    },
    {
      label: "Access issues",
      template: "I can't log in to my email for some reason, please help",
    },
    {
      label: "Network issue",
      template: "My internet is down and I can't connect to the VPN",
    },
    {
      label: "Security issue",
      template:
        "I think my account has been compromised because I received a strange email",
    },
  ];

  const insertTemplate = (template: string) => {
    if (description.trim() === "") {
      setDescription(template);
    } else {
      setDescription(template);
    }
  };

  const addTicketMutation = apiClient.ticket.createTicket.useMutation();
  const addCommentMutation = apiClient.comment.addComment.useMutation();
  const aiResponse = apiClient.openai.analyzeDescription.useMutation();


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!description.trim()) return;

    try {
      // Step 1: Call AI to extract metadata

      const AiResult = await aiResponse.mutateAsync({ description });

      if (!AiResult?.success || !AiResult.data) {
        throw new Error("AI failed to analyze the ticket");
      }

      try {
        // Wait for the ticket to be created and get the response
        const newTicket = await addTicketMutation.mutateAsync({
          description,
          title: description.substring(0, 50) + (description.length > 50 ? "..." : ""),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          assigned_at: new Date().toISOString(),
        });

        // Check if newTicket has the expected structure
        const ticketId = newTicket.ticketId; // ✅ simple and reliable
        if (!ticketId) throw new Error("Ticket ID not returned");
        try {
          //post initial comment
          const commentResults = await addCommentMutation.mutateAsync({
            ticketId,
            content: description,
            isInitial: true, // Mark this as the initial comment
          });
          console.log("commentResult:", commentResults)
        } catch (error) {
          console.error("Failed to add initial comment:", error);
        }

      } catch (error) {
        console.error("Failed to create ticket:", error);
      } finally {
        setDescription("");
        setOpen(false);
      }
    } catch (error) {
      console.error("failed to analyse description:", error);
    }
  };

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>): void {
    if (event.target.files) {
      // Convert FileList to array and append to existing attachments
      const newFiles = Array.from(event.target.files);
      setAttachments((prevAttachments) => [...prevAttachments, ...newFiles]);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Submit Support Ticket</Button>
      </DialogTrigger>
      <DialogContent>
        <ScrollArea className="max-h-[80vh]">
          <form onSubmit={handleSubmit} className="space-y-2 mx-auto h-full">
            <DialogTitle className="text-xl font-semibold">
              Submit A Support Ticket
            </DialogTitle>
            <span className="text-muted/100 dark:text-gray-50 text-sm">
              Just describe your issue - we'll handle the rest
            </span>
            <div className="py-2">
              <Separator />
            </div>

            <div>
              <Label>
                Describe your issue{" "}
                <span className="r-text text-red-500">*</span>{" "}
              </Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Please provide detailed information about your issue..."
                required
                className="mt-4 pb-10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {suggestionTemplates.map((suggestion, index) => (
                <Button
                  key={index}
                  type="button"
                  onClick={() => insertTemplate(suggestion.template)}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200 transition-colors"
                >
                  {suggestion.label}
                </Button>
              ))}
            </div>

            <div>
              <Label>Attachments (Optional)</Label>
              <label className="flex flex-col items-center my-4 justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500">
                <Paperclip className="text-gray-400 mb-2" size={32} />
                <span className="text-sm text-gray-600">
                  Drag and drop files here or click to browse
                </span>
                <Input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <ul className="mt-2 text-sm text-gray-600">
                {attachments.map((file, idx) => (
                  <li key={idx}>{file.name}</li>
                ))}
              </ul>
            </div>

            <Button type="submit">Submit Ticket</Button>

          </form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
