"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const navClass = (href: string) =>
  pathname === href
    ? "font-semibold border-b-2 border-black pb-1"
    : "text-gray-700 hover:text-black transition-colors";

  return (
    <nav className="flex justify-between items-center px-8 py-6 border-b">

      <Link href="/">
        <Image
          src="/logo.png"
          alt="AIPSA"
          width={120}
          height={40}
          priority
        />
      </Link>

      <div className="flex items-center gap-6 text-sm font-medium">
        <Link href="/" className={navClass("/")}>
  Home
</Link>
        <Link href="/about" className={navClass("/about")}>
  About
</Link>
        <Link href="/product" className={navClass("/product")}>
  Features
</Link>

<Link href="/download" className={navClass("/download")}>
  Download
</Link>

<Link href="/faq" className={navClass("/faq")}>
  FAQ
</Link>
        <Link href="/contact" className={navClass("/contact")}>
  Contact
</Link>
      </div>

    </nav>
  );
}