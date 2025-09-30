"use client";

import { Card, CardHeader, CardTitle, CardContent, Button } from "@athlon/ui";
import { CogIcon } from "lucide-react";

export default function AccountManagementUI() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CogIcon /> Account Management
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <SecurityItem
          title="Account Status"
          description="Current account status"
          status="Active"
        />
        <SecurityItem
          title="Data Export"
          description="Download your account data"
          action="Export Data"
        />
        <SecurityItem
          title="Account Deactivation"
          description="Temporarily disable your account"
          action="Deactivate"
          isDanger
        />
      </CardContent>
    </Card>
  );
}

function SecurityItem({
  title,
  description,
  status,
  action,
  isDanger,
}: {
  title: string;
  description: string;
  status?: string;
  action?: string;
  isDanger?: boolean;
}) {
  return (
    <div className="flex justify-between items-center border-b last:border-0 py-2">
      <div>
        <div className="font-medium text-slate-800 dark:text-white">{title}</div>
        <div className="text-xs text-slate-500 dark:text-white">{description}</div>
      </div>
      <div className="flex items-center gap-2">
        {status && (
          <span className="text-xs font-medium text-green-600">{status}</span>
        )}
        {action && (
          <Button variant={isDanger ? "destructive" : "secondary"} size="sm">
            {action}
          </Button>
        )}
      </div>
    </div>
  );
}
