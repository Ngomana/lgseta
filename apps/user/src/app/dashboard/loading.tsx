"use client";

import { Card } from "@athlon/ui";

export default function LoadingDashboardPage() {
  return (
    <div className="animate-pulse flex flex-1 flex-col gap-4 p-6">
      <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        <div className="bg-muted/50 aspect-video rounded-xl" />
        <div className="bg-muted/50 aspect-video rounded-xl" />
        <div className="bg-muted/50 aspect-video rounded-xl" />
      </div>
      <Card>
        <div className="bg-muted/50 p-36 flex-1 rounded-xl md:min-h-min" />
      </Card>
    </div>
  );
}
