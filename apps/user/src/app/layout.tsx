import { Roboto, Open_Sans, Lato, Poppins  } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { cn, ToastProvider } from "@athlon/ui";
import { TRPCReactProvider } from "./_components/providers.tanstack";

export const metadata: Metadata = {
  title: "Helpdesk User",
  description: "User Application",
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
          "min-h-screen bg-background text-foreground antialiased h-screen max-h-screen w-screen",
        )}`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TRPCReactProvider>
            <ToastProvider>{children}</ToastProvider>
          </TRPCReactProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
