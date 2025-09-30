import * as React from "react";
import { Label } from "./label";
import { cn } from "./lib/utils";

export interface TextFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  errorMessage?: string;
  className?: string;
  disabled?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, errorMessage, disabled, className, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {/* Always show the label */}
        {label && (
          <Label
            htmlFor={props.id}
            className={`block pl-1 text-sm ${errorMessage ? "text-red-600" : ""}`}
          >
            {label}
          </Label>
        )}

        <input
          {...props}
          ref={ref}
          className={cn(
            `flex h-9 w-full rounded-md border border-gray-200  px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-gray-500 placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:cursor-not-allowed disabled:opacity-50 ${className} outline-none`,
          )}
          //placeholder={label?.toString()} // Set placeholder to label text
          disabled={disabled}
        />

        {/* Show error message if present */}
        {errorMessage && (
          <Label htmlFor={props.id} className="mt-1 text-red-600 pl-2 text-sm">
            {errorMessage}
          </Label>
        )}
      </div>
    );
  },
);

Input.displayName = "Input"; // Add display name here
