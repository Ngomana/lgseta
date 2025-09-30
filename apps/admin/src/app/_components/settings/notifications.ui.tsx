"use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@athlon/ui";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  FormDescription,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  Switch,
  Form,
} from "@athlon/ui";
import { BellIcon, SwitchCamera } from "lucide-react";

const FormSchema = z.object({
  emailNotifications: z.boolean(),
  smsNotifications: z.boolean(),
  inAppNotifications: z.boolean(),
  ticketUpdates: z.boolean(),
  systemAnnouncements: z.boolean(),
});

export default function NoticationsUI() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      emailNotifications: true,
      smsNotifications: false,
      inAppNotifications: true,
      ticketUpdates: true,
      systemAnnouncements: true,
    },
  });

  const {success, error} = useToast();

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    success("Notification Preferences:", {
      //Some API Logic to save preferences
    });
  };

  return (
    <div className="p-6">
      <h2 className="flex items-center gap-4 text-lg font-semibold mb-4">
        <BellIcon /> Notification Preferences
      </h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="emailNotifications"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="space-y-0 5">
                      <FormLabel>Email Notifications</FormLabel>
                      <FormDescription>
                        Receive notifications via email for important updates.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="smsNotifications"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="space-y-0 5">
                      <FormLabel>SMS Notifications</FormLabel>
                      <FormDescription>
                        Receive notifications via SMS for urgent updates.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="inAppNotifications"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="space-y-0 5">
                      <FormLabel>In-App Notifications</FormLabel>
                      <FormDescription>
                        Get real-time notifications within the app.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ticketUpdates"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="space-y-0 5">
                      <FormLabel>Ticket Updates</FormLabel>
                      <FormDescription>
                        Receive updates on your support tickets.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="systemAnnouncements"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="space-y-0 5">
                      <FormLabel>System Announcements</FormLabel>
                      <FormDescription>
                        Stay informed about system updates and announcements.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          </div>
          <Button type="submit">Save Preferences</Button>
        </form>
      </Form>
    </div>
  );
}
