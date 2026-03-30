import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "APEX UI Dashboard",
  description: "Production-grade React + Tailwind dashboard with APEX UI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
