import { Poppins } from "next/font/google";
import type { Metadata } from "next";
import "./global.css";
import { ThemeProvider } from "next-themes";
import { cn, ToastProvider } from "@athlon/ui";
import { TRPCReactProvider } from "./_components/providers.tanstack";
import { TRPCErrorBoundary } from "./_components/providers/trpc.error.boundary";

export const metadata: Metadata = {
  title: "Helpdesk Admin",
  description: "Admin Application",
};

const inter = Poppins({
  subsets: ["latin"],
  weight: [ "300", "400", "500", "600", "700"], 
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={`${inter.className} ${cn(
          "min-h-screen bg-background text-foreground antialiased h-screen max-h-screen w-screen overflow-hidden",
        )}`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TRPCReactProvider>
            <TRPCErrorBoundary>
              <ToastProvider>
                <div className="h-screen max-h-screen w-screen overflow-x-hidden overflow-y-auto">
                  {children}
                </div>
              </ToastProvider>
            </TRPCErrorBoundary>
          </TRPCReactProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
