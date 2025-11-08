import "./globals.css";
import {Albert_Sans, Montserrat_Alternates} from "next/font/google"
import Link from "next/link"
const montserratAlternates = Montserrat_Alternates({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat-alternates"
})
const albertSans = Albert_Sans({
  subsets: ["latin"],
  display: "swap"
})
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${albertSans.className} ${montserratAlternates.className}`}>
        <header>
          <nav>
            <Link href={"/"}><p>logo here</p></Link>
            <ul>
              <Link href={"/3d-models"}><li>3d models</li></Link>
              <Link href={"/about"}><li>about</li></Link>
            </ul>
          </nav>
        </header>
        {children}

        <footer></footer>
      </body>
    </html>
  );
}
