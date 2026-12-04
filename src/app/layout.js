import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"] });

export const metadata = {
  title: "Pablo Mota · Desarrollador web",
  description: "Portfolio de un estudiante de DAW en Málaga: Java, JavaScript, Python, React y Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} ${unbounded.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
