"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserOutput } from "@athlon/types";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Input,
  Button,
  Form,
  FormField,
  FormLabel,
  FormItem,
} from "@athlon/ui";
import { UserIcon } from "lucide-react";
import { useState } from "react";

const FormSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  department: z.string().optional(),
  jobTitle: z.string().optional(),
  employeeId: z.string().optional(),
});

export default function ProfileUI({ user }: { user: UserOutput }) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      fullName: user.full_name,
      email: user.email,
      phone: user.contact_number ?? undefined,
      department: user.role_type,
      jobTitle: user.account_status,
      employeeId: user.id ? String(user.id) : undefined, // Convert employeeId to string
    },
  });
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="p-6">
      <h2 className="flex items-center gap-4 text-lg font-semibold mb-6">
        <UserIcon /> Profile Information
      </h2>
      <div className="text-center mb-4">
        <div className="inline-block relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 text-white text-3xl flex items-center justify-center font-bold">
            {user.full_name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full opacity-0 hover:opacity-100 cursor-pointer text-white text-xs">
            Change
          </div>
        </div>
        <p className="mt-2 font-medium">{user.full_name}</p>
        {/* <span className="flex items-center justify-center text-xs bg-slate-200 text-slate-600 mx-44 my-2 p-1 text-uppercase rounded-full">
              {user.role}
            </span> */}
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit((data) => console.log(data))}
          className="space-y-4"
        >
          <div>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-between">
                    <FormLabel>Full Name</FormLabel>
                    <Input {...field} />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-between">
                    <FormLabel>Email</FormLabel>
                    <Input
                      {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        setInputValue(e.target.value);
                      }}
                    />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-between">
                    <FormLabel>Phone</FormLabel>
                    <Input {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        setInputValue(e.target.value);
                      }} />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="department"
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-between">
                    <FormLabel>Department</FormLabel>
                    <Input {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        setInputValue(e.target.value);
                      }} />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="jobTitle"
                render={({ field }) => (
                  <FormItem className="flex flex-col justify-between">
                    <FormLabel>Job Title</FormLabel>
                    <Input {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        setInputValue(e.target.value);
                      }} />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <div className="flex gap-3">
            <Button type="submit">Save Changes</Button>
            <Button type="reset" variant="secondary">
              Cancel
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
