export default function DownloadButtons() {
  return (
    <div className="flex flex-col sm:flex-row justify-center gap-6 mt-10">
      <button
        className="bg-gray-900 text-white px-10 py-4 rounded-xl text-xl hover:bg-gray-800 transition-colors"
      >
        App Store - Coming Soon
      </button>

      <button
        className="bg-gray-900 text-white px-10 py-4 rounded-xl text-xl hover:bg-gray-800 transition-colors"
      >
        Google Play - Coming Soon
      </button>
    </div>
  );
}