// app/_components/auth/submit-button.tsx
"use client";
import { Button } from "@athlon/ui";
import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full h-11 sm:h-12 text-base" disabled={pending}>
      {pending ? "Signing In..." : "Sign In"}
    </Button>
  );
}
