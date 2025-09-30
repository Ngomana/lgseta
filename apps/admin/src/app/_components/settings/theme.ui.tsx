"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Label,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
} from "@athlon/ui";
import { PaintRoller } from "lucide-react";

export default function ThemeSettingsUI() {
  return (
    <div className="p-6">
      <h2 className="flex items-center gap-4 text-lg font-semibold mb-4">
        <PaintRoller /> Theme Settings
      </h2>
      <Label>Theme</Label>
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select theme" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Themes</SelectLabel>
            <SelectItem value="light">Light Mode</SelectItem>
            <SelectItem value="dark">Dark Mode</SelectItem>
            <SelectItem value="auto">Auto (System)</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
