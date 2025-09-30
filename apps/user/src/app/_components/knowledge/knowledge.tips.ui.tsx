"use client";

import { Button, Card, CardContent, CardHeader, CardTitle } from "@athlon/ui";
import {
  ChevronDownCircle,
  Globe2,
  HelpCircleIcon,
  HelpingHandIcon,
  HomeIcon,
  KeyRoundIcon,
  PrinterIcon,
  Trash2,
} from "lucide-react";

export default function KnowledgeQuickTips() {
  return (
    <Card>
      <CardHeader className="flex flex-row border-b mx-3 mb-4 items-center justify-between space-y-0 pb-4">
        <HelpingHandIcon />
        <CardTitle className="flex text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
          Quick Tips
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 pb-6">
          <Card>
            <CardHeader className="flex items-center space-x-2">
              <p className="w-6 h-6 text-blue-600 text-lg font-bold">5</p>
              <CardTitle className="text-sm font-semibold">
               Total Tips
              </CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="flex items-center space-x-2">
              <p className="w-6 h-6 text-blue-600 text-lg font-bold ">2.5</p>
              <CardTitle className="text-sm font-semibold">
                Avg Resolution
              </CardTitle>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                (Min)
              </p>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="flex items-center space-x-2">
              <p className="w-6 h-6 text-blue-600 text-lg font-bold">94%</p>
              <CardTitle className="text-sm font-semibold">
                Success Rate
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Button variant="outline" className="w-full">
          View All Tips
        </Button>

        <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
          <li>
            <div className="flex space-x-2 items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200 mt-4">
              <div className="flex items-center space-x-2">
                <Trash2 />
                <strong>Check your spam folder</strong>
              </div>
              <ChevronDownCircle className="h-4 w-4 text-gray-500 dark:text-gray-400 float-right" />
            </div>
          </li>
          <li>
            <div className="flex space-x-2 items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200 mt-4">
              <div className="flex items-center space-x-2">
                <KeyRoundIcon />
                <strong>Resetting your password on intranet</strong>
              </div>
              <ChevronDownCircle className="h-4 w-4 text-gray-500 dark:text-gray-400 float-right" />
            </div>
          </li>
          <li>
            <div className="flex space-x-2 items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200 mt-4">
              <div className="flex items-center space-x-2">
                <Globe2 />
                <strong>Troubleshoot common network issues</strong>
              </div>
              <ChevronDownCircle className="h-4 w-4 text-gray-500 dark:text-gray-400 float-right" />
            </div>
          </li>
          <li>
            <div className="flex space-x-2 items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200 mt-4">
              <div className="flex items-center space-x-2">
                <HomeIcon />
                <strong>Accessing the intranet resources from home</strong>
              </div>
              <ChevronDownCircle className="h-4 w-4 text-gray-500 dark:text-gray-400 float-right" />
            </div>
          </li>
          <li>
            <div className="flex space-x-2 items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200 mt-4">
              <div className="flex items-center space-x-2">
                <PrinterIcon />
                <strong>Fixing common printer error</strong>
              </div>
              <ChevronDownCircle className="h-4 w-4 text-gray-500 dark:text-gray-400 float-right" />
            </div>
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}
