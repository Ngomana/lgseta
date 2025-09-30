import { KanbanHeading } from "./kanban-heading.ui";

interface KanbanCardProps {
  id: number;
  title: string;
  description: string;
  status: "OPEN" | "IN PROGRESS" | "CLOSED" | "ON HOLD" | "OVERDUE";
  priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
}

interface KanbanParentProps {
  title: string;
  ticketStatus?: "OPEN" | "IN PROGRESS" | "CLOSED" | "ON HOLD" | "OVERDUE";
  data?: KanbanCardProps[];
  children?: React.ReactNode;
}

export function KanbanParent(props: KanbanParentProps) {
  return (
    <div className="w-full flex flex-col  ">
      <KanbanHeading title={props.title} />
      <div className="p-2 space-y-2  overflow-y-auto overflow-hidden">
        {props.children}
      </div>
    </div>
  );
}
