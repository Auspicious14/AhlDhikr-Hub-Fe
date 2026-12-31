import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

const COLUMNS = [
  {
    title: "Sitemap",
    links: [
      { href: "/", label: "Home" },
      { href: "/ask", label: "Ask a Question" },
      { href: "/my-dhikr", label: "My Dhikr" },
      { href: "/#how-it-works", label: "How It Works" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

const SOCIALS = [
  { href: "https://twitter.com", label: "Twitter", Icon: Twitter },
  { href: "https://facebook.com", label: "Facebook", Icon: Facebook },
  { href: "https://instagram.com", label: "Instagram", Icon: Instagram },
];

const Footer = () => (
  <footer className="border-t border-line bg-surface text-fg">
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-2 gap-10 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-5">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="" width={36} height={36} />
            <span className="font-heading text-xl font-bold">AhlDhikr Hub</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-muted">
            An Islamic Q&amp;A platform where users can ask any faith-related question and get answers
            sourced directly from the Quran &amp; Sahih Hadith.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title} className="lg:col-span-2">
            <h2 className="font-sans text-sm font-semibold">{column.title}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-fg-muted transition-colors hover:text-accent-text">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 lg:col-span-3">
          <h2 className="font-sans text-sm font-semibold">Connect With Us</h2>
          <ul className="mt-4 flex gap-2">
            {SOCIALS.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-button border border-line text-fg-muted transition-colors hover:border-accent/60 hover:text-accent-text"
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 border-t border-line pt-6 text-sm text-fg-muted">
        &copy; {new Date().getFullYear()} AhlDhikr Hub. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
