import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen p-8 md:p-24 flex flex-col items-center justify-center text-center bg-[#FAFAFA]">
      <h1
        className="text-8xl md:text-[150px] font-bold leading-none tracking-tighter mb-4"
        style={{ fontFamily: "var(--font-space-grotesk)" }}
      >
        404
      </h1>

      <div className="bg-neo-pink text-white font-bold px-8 py-3 border-3 border-black shadow-neo transform -rotate-2 mb-8 text-2xl md:text-4xl">
        TERM NOT FOUND
      </div>

      <p className="text-xl md:text-2xl font-medium mb-12 max-w-xl leading-relaxed">
        We searched the entire dictionary, but it looks like this concept hasn&apos;t
        been defined yet.
      </p>

      <Link
        href="/"
        className="bg-neo-yellow border-3 border-black px-8 py-4 font-bold text-xl md:text-2xl shadow-neo hover:shadow-neo-hover hover:translate-y-[2px] hover:translate-x-[2px] transition-all"
      >
        ← RETURN TO HOME
      </Link>
    </main>
  );
}
