import DownloadButtons from "@/components/DownloadButtons";

  export default function Home() {
    return (
      <main className="min-h-screen">


{/* Hero Section */}

<section className="flex flex-col items-center justify-center text-center py-32 px-6">

  <h1 className="text-6xl font-bold mb-6">
    Smarter Shopping Starts Here
  </h1>

  <p className="max-w-3xl text-xl text-gray-600 leading-8 mb-6">
    AIPSA is your intelligent shopping companion that helps you
    track products, monitor price changes, receive timely alerts,
    and make confident buying decisions.
  </p>

  <p className="max-w-2xl text-lg text-gray-500 mb-10">
    One app. Smarter shopping. Better decisions.
  </p>

 <DownloadButtons />

</section>
 

{/* How AIPSA Works */}

<section className="bg-gray-50 py-20 px-6">

  <div className="max-w-6xl mx-auto">

    <h2 className="text-4xl font-bold text-center mb-16">
      How AIPSA Works
    </h2>

    <div className="grid md:grid-cols-4 gap-10 text-center">

      <div>
        <div className="text-5xl mb-4">1️⃣</div>

        <h3 className="font-semibold text-xl mb-3">
          Add Products
        </h3>

        <p className="text-gray-600">
          Add the products you want to track to your personal watchlist.
        </p>
      </div>

      <div>
        <div className="text-5xl mb-4">2️⃣</div>

        <h3 className="font-semibold text-xl mb-3">
          We Monitor
        </h3>

        <p className="text-gray-600">
          AIPSA continuously monitors important product changes for you.
        </p>
      </div>

      <div>
        <div className="text-5xl mb-4">3️⃣</div>

        <h3 className="font-semibold text-xl mb-3">
          Get Updates
        </h3>

        <p className="text-gray-600">
          Receive timely notifications when prices or availability change.
        </p>
      </div>

      <div>
        <div className="text-5xl mb-4">4️⃣</div>

        <h3 className="font-semibold text-xl mb-3">
          Shop Smarter
        </h3>

        <p className="text-gray-600">
          Make confident purchasing decisions with the right information at the right time.
        </p>
      </div>

    </div>

  </div>

</section>

{/* Features Section */}

<section id="features" className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-10">
              Features
            </h2>

            <ul className="space-y-4 text-lg">
  <li>✓ Product Tracking</li>
  <li>✓ Price Monitoring</li>
  <li>✓ Stock Availability Alerts</li>
  <li>✓ Smart Watchlists</li>
  <li>✓ Deal Intelligence</li>
  <li>✓ AI Shopping Assistant (Coming Soon)</li>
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
  Development Status
</h2>

   <p className="text-lg leading-8">
  AIPSA is currently under active development. We are focused on
  delivering a reliable shopping companion with intelligent product
  tracking, price monitoring and timely notifications.
</p>

<p className="mt-6 text-gray-600">
  Stay tuned for our official public launch.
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

   <DownloadButtons />

<p className="mt-6 text-sm text-gray-600">
  Currently in development – Launching Soon
</p>

  </section>


      </main>
    );
  }