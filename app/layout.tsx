import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Tic tac toe | The Little Game Club", description: "A little friendly competition for two players." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
