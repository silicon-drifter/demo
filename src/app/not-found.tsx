import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-black text-slate-900">Article not found</h1>
      <p className="mt-2 text-slate-600">This article code is not in the catalog. Check the code or go back to the full list.</p>
      <Link href="/#catalog" className="hard mt-6 inline-block rounded-md border-2 border-slate-900 bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white">
        Back to catalog
      </Link>
    </main>
  );
}
