import { Card, CardHeader, CardTitle } from "./card";

interface KanbanHeadingProps {
  title: string;
}
export function KanbanHeading(props: KanbanHeadingProps) {
  return (
    <Card className="text-center">
      <CardHeader className="py-3">
        <CardTitle>{props.title}</CardTitle>
      </CardHeader>
    </Card>
  );
}
