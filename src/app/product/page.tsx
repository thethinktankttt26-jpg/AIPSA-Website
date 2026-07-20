export default function ProductPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-20">

      <h1 className="text-5xl font-bold mb-8">
        Product Information
      </h1>

      <p className="text-lg leading-8 text-gray-700 mb-12">
        AIPSA is designed to simplify online shopping by helping users
        stay informed about the products they care about. From tracking
        price changes to monitoring product availability, AIPSA keeps
        important shopping updates in one convenient place.
      </p>

      <h2 className="text-3xl font-semibold mb-6">
        Core Features
      </h2>

      <div className="grid md:grid-cols-2 gap-8 mb-16">

        <div className="border rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3">
            Product Tracking
          </h3>
          <p className="text-gray-600">
            Follow products you're interested in and keep them organised
            in one place.
          </p>
        </div>

        <div className="border rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3">
            Price Monitoring
          </h3>
          <p className="text-gray-600">
            Stay informed about price changes without manually checking
            retailer websites.
          </p>
        </div>

        <div className="border rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3">
            Stock Availability
          </h3>
          <p className="text-gray-600">
            Know when products become available so you never miss an
            opportunity.
          </p>
        </div>

        <div className="border rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3">
            Smart Notifications
          </h3>
          <p className="text-gray-600">
            Receive timely alerts about important product updates that
            matter to you.
          </p>
        </div>

      </div>

      <h2 className="text-3xl font-semibold mb-6">
        Who is AIPSA for?
      </h2>

      <p className="text-lg leading-8 text-gray-700 mb-12">
        AIPSA is built for anyone who wants to make informed purchasing
        decisions. Whether you're waiting for a better price, tracking a
        popular product or simply planning your next purchase, AIPSA
        helps you stay updated with less effort.
      </p>

      <h2 className="text-3xl font-semibold mb-6">
        Coming Soon
      </h2>

      <p className="text-lg leading-8 text-gray-700">
        We continue to enhance AIPSA with new capabilities that make
        shopping even smarter. Additional features will be introduced in
        future releases.
      </p>

    </main>
  );
}