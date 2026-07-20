import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t py-10 text-center text-sm text-gray-600">

      <div className="flex justify-center gap-6 flex-wrap">

        <Link href="/privacy">
          Privacy Policy
        </Link>

        <Link href="/terms">
          Terms & Conditions
        </Link>

        <Link href="/faq">
          FAQ
        </Link>

        <Link href="/contact">
          Contact
        </Link>


      </div>

      <p className="mt-4">
        © 2026 AIPSA. All rights reserved.
      </p>

    </footer>
  );
}