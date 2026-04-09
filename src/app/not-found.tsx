import Link from "next/link";

export const dynamic = "force-dynamic";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white">
      <div className="text-center">
        <h1 className="text-4xl font-semibold">404</h1>
        <p className="mt-4 text-gray-400">Page not found</p>
        <Link href="/" className="mt-6 inline-block text-sm text-blue-400 hover:underline">
          Go back home
        </Link>
      </div>
    </div>
  );
}
