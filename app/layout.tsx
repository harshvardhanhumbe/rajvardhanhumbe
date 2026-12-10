import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajvardhan Sushil Humbe | Medical Portfolio",
  description: "A personal portfolio of Rajvardhan Sushil Humbe, fourth-year MBBS student at Government Medical College, Parbhani.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
