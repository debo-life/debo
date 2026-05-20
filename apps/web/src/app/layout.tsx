import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Debo - Your Private Memory OS",
  description:
    "Capture anything, ask your past, keep your data on your device. A local-first private memory OS for Mac.",
  metadataBase: new URL("https://debo.life"),
  openGraph: {
    title: "Debo - Your Private Memory OS",
    description:
      "Capture anything, ask your past, keep your data on your device.",
    url: "https://debo.life",
    siteName: "Debo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Debo - Your Private Memory OS",
    description:
      "Capture anything, ask your past, keep your data on your device.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-bg text-text antialiased">{children}</body>
    </html>
  );
}
