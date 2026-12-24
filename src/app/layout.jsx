import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { Overpass } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { getEntries } from "@/lib/content";
import { site } from "@/lib/site";

const overpass = Overpass({ subsets: ["latin"], variable: "--font-overpass" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  manifest: "/site.webmanifest",
  openGraph: { siteName: site.name, locale: "en_GB", type: "website" },
};

// A section joins the menu once it has something to read.
async function getNav() {
  const [learning, architecture] = await Promise.all([
    getEntries("learning"),
    getEntries("architecture"),
  ]);
  return [
    learning.length > 0 && { href: "/learning", label: "Learning" },
    architecture.length > 0 && { href: "/architecture", label: "Architecture" },
    { href: "/#projects", label: "Projects" },
  ].filter(Boolean);
}

export default async function RootLayout({ children }) {
  const nav = await getNav();
  return (
    <html lang="en-GB" className={overpass.variable}>
      <body className="mx-auto flex min-h-screen max-w-5xl flex-col px-5">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-paper focus:p-2"
        >
          Skip to content
        </a>
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4">
          <Link href="/" className="-ml-2">
            <Image src="/logo.png" width={114} height={40} alt="Olesin, home" priority />
          </Link>
          <nav aria-label="Main">
            <ul className="flex gap-5">
              {nav.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-2 text-ink no-underline hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main id="main" tabIndex={-1} className="flex-1 py-12 outline-none">
          {children}
        </main>
        <footer className="label py-6">© {site.name}</footer>
        <Analytics />
      </body>
    </html>
  );
}
