import DownloadButtons from "@/components/DownloadButtons";

export default function DownloadPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-20">

      <h1 className="text-5xl font-bold mb-8">
        Download AIPSA
      </h1>

      <p className="text-lg leading-8 text-gray-700 mb-12">
        Download AIPSA on your preferred platform and stay informed about
        the products you care about with intelligent product tracking,
        timely notifications, and smart shopping insights.
      </p>

      <DownloadButtons />

      <p className="mt-6 text-center text-gray-600 mb-16">
        AIPSA is currently under development. Download links will become
        available when the app is officially released.
      </p>

      <h2 className="text-3xl font-semibold mb-6">
        Platform Availability
      </h2>

      <p className="text-lg leading-8 text-gray-700 mb-10">
        AIPSA will be available for both iOS and Android devices following
        the official public launch.
      </p>

      <h2 className="text-3xl font-semibold mb-6">
        App Updates
      </h2>

      <p className="text-lg leading-8 text-gray-700 mb-10">
        We regularly improve AIPSA with performance enhancements, new
        features, and security updates to deliver the best possible
        experience.
      </p>

      <h2 className="text-3xl font-semibold mb-6">
        Stay Updated
      </h2>

      <p className="text-lg leading-8 text-gray-700">
        Follow this website for the latest announcements and official
        release information. Download links will be published here as soon
        as AIPSA becomes available.
      </p>

    </main>
  );
}