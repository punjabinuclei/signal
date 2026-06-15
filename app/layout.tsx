
import Navbar from "@/components/navbar";
import "./globals.css";
import { liberationSerif } from "@/lib/fonts";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={liberationSerif.variable}
    >
       <body className={liberationSerif.className}>
        <Navbar/>
        {children}</body>
    </html>
  );
}


