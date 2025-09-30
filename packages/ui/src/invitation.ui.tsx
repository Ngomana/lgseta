"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Button } from "./button";
import { UploadIcon, Trash2 } from "lucide-react";
import { Label } from "./label";
import { Input } from "./input";
import {
  Table,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import { useState, useMemo } from "react";

interface UserInvitationProps {
  title: string;
}

type Invite = {
  email: string;
  role: string;
};

const roles = ["Viewer", "Editor", "Admin"];

export default function UserInvitation(props: UserInvitationProps) {
  const [emailInput, setEmailInput] = useState("");
  const [invites, setInvites] = useState<Invite[]>([]);

  const handleAddManualEmail = () => {
    if (!emailInput.trim()) return;
    setInvites((prev) => [
      ...prev,
      { email: emailInput.trim(), role: roles[0] || "Viewer" },
    ]);
    setEmailInput("");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    const isCSV = file.name.endsWith(".csv");

    reader.onload = (event) => {
      const data = event.target?.result;
      if (!data) return;

      if (isCSV) {
        const parsed = Papa.parse(data as string, { header: true });
        const emails = parsed.data
          .map((row: any) => row.email?.trim())
          .filter(Boolean);
        addEmails(emails);
      } else {
        const workbook = XLSX.read(data, { type: "binary" });
        const firstSheetName = workbook.SheetNames[0];
        if (!firstSheetName) return;
        const sheet = workbook.Sheets[firstSheetName];
        if (!sheet) return;
        const rows: any[] = XLSX.utils.sheet_to_json(sheet);
        const emails = rows.map((row) => row.email?.trim()).filter(Boolean);
        addEmails(emails);
      }
    };

    if (isCSV) reader.readAsText(file);
    else reader.readAsBinaryString(file);
  };

  const addEmails = (emails: string[]) => {
    const newEntries = emails.map((email) => ({ email, role: roles[0] || "Viewer" }));
    setInvites((prev) => [...prev, ...newEntries]);
  };

  const handleRoleChange = (index: number, role: string) => {
    setInvites((prev) =>
      prev.map((invite, i) => (i === index ? { ...invite, role } : invite)),
    );
  };

  const handleDelete = (index: number) => {
    setInvites((prev) => prev.filter((_, i) => i !== index));
  };

  const columns = useMemo(
    () => [
      {
        header: "Email",
        accessorKey: "email",
        cell: (info: any) => info.getValue(),
      },
      {
        header: "Role",
        accessorKey: "role",
        cell: ({ row }: any) => (
          <select
            className="border rounded px-2 py-1"
            value={row.original.role}
            onChange={(e) => handleRoleChange(row.index, e.target.value)}
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        ),
      },
      {
        header: "Actions",
        id: "actions",
        cell: ({ row }: any) => (
          <Button variant="ghost" onClick={() => handleDelete(row.index)}>
            <Trash2 className="w-4 h-4 text-red-500" />
          </Button>
        ),
      },
    ],
    [],
  );

  const table = useReactTable({
    data: invites,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size={"sm"}>{props.title}</Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl h-full max-h-1/2 ">
        <DialogHeader>
          <DialogTitle>Invite User</DialogTitle>
          <DialogDescription>
            Add individuals via email or file upload
          </DialogDescription>
        </DialogHeader>

        {/* Manual Input */}
        <div className="grid gap-2">
          <Label htmlFor="email-input">Email</Label>
          <div className="flex gap-2">
            <Input
              id="email-input"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="johndoe@example.com"
              type="email"
            />
            <Button type="button" onClick={handleAddManualEmail}>
              Add
            </Button>
          </div>
        </div>

        {/* File Upload */}
        <div className="flex items-center space-x-4 my-4">
          <UploadIcon className="w-4 h-4" />
          <Label htmlFor="file-upload" className="cursor-pointer">
            Upload Excel or CSV File
          </Label>
          <Input
            id="file-upload"
            type="file"
            accept=".csv,.xlsx"
            onChange={handleFileUpload}
          />
        </div>

        {/* Email Table */}
        {invites.length > 0 && (
          <div className="mt-4 border rounded p-2 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-2 py-1 text-left border-b"
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-2 py-1 border-b">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <DialogFooter className="mt-4">
          <Button>Send Invitation</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
