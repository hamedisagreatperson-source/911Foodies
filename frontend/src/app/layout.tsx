import type { Metadata } from "next";
import "./globals.css";
import LayoutShell from "@/components/LayoutShell";

export const metadata: Metadata = {
  title: "911Foodies — When Hunger Calls, We Answer",
  description: "Pizza, Burgers, Tacos, Burritos & more. Order online for delivery or dine-in at Aïn Beïda, Oum El Bouaghi, Algeria.",
  keywords: ["911Foodies", "food delivery", "pizza", "burgers", "Algeria", "Aïn Beïda"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
