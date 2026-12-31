import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DentOS | Dental Practice Operating System",
  description: "A unified operating system for modern dental practices."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
