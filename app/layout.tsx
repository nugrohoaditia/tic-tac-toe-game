import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
const nunito = Nunito({ subsets: ["latin"], display: "swap", variable: "--font-nunito" });
export const metadata: Metadata = { title: "Tic tac toe | The Little Game Club", description: "A little friendly competition for two players." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={nunito.variable}><body>{children}</body></html>; }
