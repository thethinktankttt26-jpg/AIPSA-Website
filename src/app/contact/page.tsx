export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-center mb-6">
        Contact Us
      </h1>

      <p className="text-xl text-gray-600 text-center mb-16">
        We'd love to hear from you. If you have any questions, feedback, or
        partnership enquiries, please get in touch.
      </p>

      <div className="space-y-12">

        <section>
          <h2 className="text-2xl font-semibold mb-3">
            General Enquiries
          </h2>

          <p className="text-gray-700 leading-8">
            For general questions about AIPSA, please contact us at:
          </p>

          <p className="mt-4 text-lg font-medium">
            support@aipsa.ai
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">
            Business & Partnerships
          </h2>

          <p className="text-gray-700 leading-8">
            If you're interested in working with AIPSA or exploring partnership
            opportunities, we'd be happy to hear from you.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">
            Response Time
          </h2>

          <p className="text-gray-700 leading-8">
            We aim to respond to all enquiries as quickly as possible.
          </p>
        </section>

      </div>
    </main>
  );
}