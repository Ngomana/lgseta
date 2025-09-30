"use client";

import { Card, CardHeader, CardTitle, CardContent, Button } from "@athlon/ui";
import { LockIcon } from "lucide-react";

export default function AccountSecurityUI() {
  return (
    <div className="p-6">
      <h2 className="flex items-center gap-4 text-lg font-semibold mb-4">
        <LockIcon /> Account Security
      </h2>
      <div className="space-y-4">
        <SecurityItem
          title="Password"
          description="Last changed 3 months ago"
          status="Strong"
          action="Change"
        />
        <SecurityItem
          title="Two-Factor Authentication"
          description="Add an extra layer of security"
          status="Disabled"
          action="Enable"
        />
        <SecurityItem
          title="Login Sessions"
          description="Manage active sessions"
          action="View Sessions"
        />
      </div>
    </div>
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
        <div className="font-medium text-slate-800 dark:text-white">
          {title}
        </div>
        <div className="text-xs text-slate-500 dark:text-white">
          {description}
        </div>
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
