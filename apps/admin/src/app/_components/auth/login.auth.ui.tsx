"use client";

import Link from "next/link";
import { Card, CardContent, Input, Button, Label, useToast } from "@athlon/ui";
import { Lock, Mail } from "lucide-react";
import { useState } from "react";
import { redirect } from "next/navigation";
import { SubmitButton } from "./submit.button";

type LoginAuthProps = {
    loginAction: (formData: FormData) => Promise<{ success?: boolean; message?: string }>;
};

export default function LoginAuthUI({ loginAction }: LoginAuthProps) {
    // You can keep controlled inputs for UX, just ensure `name` attributes exist
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { success, error } = useToast();


    const handleSubmit = async (formData: FormData) => {

        try {
            const result = await loginAction(formData);

            if (result.success) {
                // Show success toast
                success(result.message || "Login successful!");

                // Redirect after a short delay
                setTimeout(() => {
                    redirect("/dashboard/tickets");
                }, 1500);
            } else if (result.success === false) {
                // Show error toast
                error(result.message || "Login failed. Please try again.");
            }
        } catch (e) {
            // Errors are handled by server redirect with flash_error
            console.error("Client-side error:", e);

        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center flex flex-col items-center justify-center">
                    <img src="https://lgseta.org.za/wp-content/uploads/2023/03/LGSETA-Logo-horizontal-fc-on-white1.png" alt="logo" className="h-32" />
                    <h1 className="text-3xl -mt-8 font-bold">Helpdesk</h1>
                    <p className="mt-2 text-sm text-gray-600">Admin Dashboard</p>
                </div>
            </div>

            <div className="flex flex-col gap-6">
                <Card className="overflow-hidden p-0">
                    <CardContent className="grid p-0 md:grid-cols-2">
                        <form className="p-6 md:p-8" action={handleSubmit}>
                            <div className="flex flex-col gap-6">
                                <div className="flex flex-col items-center text-center">
                                    <Lock />
                                    <h1 className="text-2xl mt-1 font-bold">Welcome back</h1>
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="email">Email</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-2 w-4 h-4 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="info@lgseta.org.za"
                                            className="pr-10 pl-8"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-3">
                                    <div className="flex items-center">
                                        <Label htmlFor="password">Password</Label>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-2 w-4 h-4 text-muted-foreground" />
                                        <Input
                                            id="password"
                                            name="password"
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="pr-10 pl-8"
                                            required
                                        />
                                    </div>
                                </div>

                                <SubmitButton />

                                <div className="text-center">
                                    <Link
                                        href="/forgot-password"
                                        className="text-sm text-primary hover:underline"
                                    >
                                        Forgot your password?
                                    </Link>
                                </div>
                            </div>
                        </form>
                        <div className="bg-muted relative hidden md:block">
                            <img
                                src="https://lgseta.org.za/wp-content/uploads/2023/03/DSC_0006.jpg"
                                alt="Image"
                                className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                            />
                        </div>
                    </CardContent>
                </Card>
                <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
                    By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
                    and <a href="#">Privacy Policy</a>.
                </div>
            </div>

        </div>
    );
}