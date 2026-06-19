  import Link from "next/link";

  import Image from "next/image";


  export default function Home() {
    return (
      <main className="min-h-screen">

      {/* Navigation */}

  <nav className="flex justify-between items-center px-8 py-6 border-b">
    <Image
    src="/logo.png"
    alt="AIPSA"
    width={120}
    height={40}
  />

    <div className="flex gap-6">
      <Link href="/faq">FAQ</Link>
      <Link href="/contact">Contact Us</Link>
    </div>
  </nav>

        {/* Hero Section */}

        <section className="flex flex-col items-center justify-center text-center py-32 px-6">
          <h1 className="text-6xl font-bold mb-6">
            AIPSA
          </h1>

          <p className="text-2xl mb-4">
            Track products.
          </p>

          <p className="text-2xl mb-4">
            Monitor price changes.
          </p>

          <p className="text-2xl mb-10">
            Shop smarter.
          </p>

          <button className="bg-black text-white px-8 py-3 rounded-lg">
            Coming Soon
          </button>
        </section>

        {/* About Section */}

        <section className="max-w-4xl mx-auto px-6 py-20">
          <h2 className="text-4xl font-bold mb-6">
            What is AIPSA?
          </h2>

          <p className="text-lg leading-8">
            AIPSA helps shoppers track products, monitor price changes,
            receive alerts and make smarter shopping decisions across
            their favourite retailers.
          </p>
        </section>

        {/* Features Section */}

        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-10">
              Features
            </h2>

            <ul className="space-y-4 text-lg">
              <li>✓ Product Tracking</li>
              <li>✓ Price Monitoring</li>
              <li>✓ Smart Alerts</li>
              <li>✓ Favourite Retailers</li>
            </ul>

            <p className="mt-10 text-gray-600">
              Coming Soon
            </p>
          </div>
        </section>


  {/* Current Status */}

  <section className="py-20 px-6">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-6">
        Current Status
      </h2>

      <p className="text-lg leading-8">
        AIPSA is currently under development.
        Product tracking, price monitoring and smart alerts
        are being actively built and tested.
      </p>

      <p className="mt-6 text-gray-600">
        Public release coming soon.
      </p>
    </div>
  </section>

  {/* Download */}

  <section className="py-20 text-center">
    <h2 className="text-4xl font-bold mb-10">
      Get AIPSA
    </h2>

    <div className="flex justify-center gap-6">
      <button className="bg-black text-white px-8 py-3 rounded-lg">
        App Store - Coming Soon
      </button>

    <p className="mt-4 text-sm text-gray-600">
  Currently in development - Launching Soon
</p>

      <button className="bg-black text-white px-8 py-3 rounded-lg">
        Google Play - Coming Soon
      </button>
      
    </div>
  </section>

        {/* Footer */}

      <footer className="border-t py-10 text-center text-sm text-gray-600">
    <div className="flex justify-center gap-6 flex-wrap">
      <Link href="/privacy">Privacy Policy</Link>
      <Link href="/terms">Terms & Conditions</Link>
      <Link href="/faq">FAQ</Link>
      <Link href="/contact">Contact Us</Link>
      <Link href="/delete-account">Delete Account</Link>
    </div>

    <p className="mt-4">
      © 2026 AIPSA
    </p>
  </footer>

      </main>
    );
  }