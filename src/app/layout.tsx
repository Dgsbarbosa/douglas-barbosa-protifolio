import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/_components/layout/Navbar";
import { Footer } from "@/_components/layout/Footer";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Douglas Barbosa",

  description:
    "Supervisor Operacional e Desenvolvedor Full Stack",

  keywords: [
    "Douglas Barbosa",
    "Supervisor Operacional",
    "Next.js",
    "Python",
    "Desenvolvedor"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-primary-bg">
        <div className="b px-18 pt-6 pb-12 w-full h-screen border-2 ">
          <div className="bg-second-bg flex w-full h-full ">
            <NavBar />
            <div className=" w-full h-full overflow-y-auto py-6 px-8 ">
              <div className="h-full overflow-y-auto shadow-md shadow-primary-bg rounded border border-second-bg">{children}</div>
            </div>

          </div>
          <Footer />

        </div>


      </body>
    </html>
  );
}
