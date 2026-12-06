import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center max-w-lg px-6">

        <div className="text-7xl mb-6">
          📚
        </div>

        <h1 className="text-6xl font-bold text-slate-900 mb-4">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-slate-700 mb-4">
          Subject Not Found
        </h2>

        <p className="text-slate-500 mb-8">
          The course you are looking for does not exist in Revision Hub.
        </p>

        <Link
          href="/"
          className="inline-block rounded-xl bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition"
        >
          Return to Home
        </Link>

      </div>
    </main>
  );
}