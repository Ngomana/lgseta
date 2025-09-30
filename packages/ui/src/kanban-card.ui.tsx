"use client";
import { MessageCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";
import { Badge } from "./badge";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { DialogFooter, DialogHeader } from "./dialog";

interface KanbanCardProps {
  title: string;
  description: string;
  status: "OPEN" | "IN PROGRESS" | "CLOSED" | "ON HOLD" | "OVERDUE";
}

export function KanbanCard(props: KanbanCardProps) {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData("text", props.title);
    console.log(e);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div
          draggable
          onDragStart={handleDragStart}
          className="max-h-64 relative my-2 overflow-hidden cursor-pointer hover:shadow-md transition-shadow rounded-md border"
        >
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold leading-tight">
                {props.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="relative pb-3">
              <div className="relative max-h-32 overflow-hidden">
                <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                  {props.description}
                </CardDescription>
                {/* Gradient fade overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-card to-transparent pointer-events-none" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center pt-3">
              {/* @ts-ignore */}
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
              <Badge variant="secondary" className="text-xs">
                {props.status}
              </Badge>
            </CardFooter>
          </Card>
        </div>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{props.title}</DialogTitle>
          <DialogDescription>{props.description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>Close</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
