import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PashuCare Quantum",
  description: "AI-powered livestock healthcare and vaccination management",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
