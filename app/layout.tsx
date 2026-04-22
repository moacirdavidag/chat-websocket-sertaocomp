import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Chat Websocket - Sertão Comp",
  description: "IV Sertão Comp - Minicurso Websocket - Moacir David",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
