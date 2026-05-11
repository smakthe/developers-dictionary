import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
    <main className="min-h-screen p-8 md:p-24 max-w-4xl mx-auto flex flex-col items-center justify-center">
      <div className="text-center mb-12">
        <h1
          className="text-5xl md:text-7xl font-bold tracking-tighter mb-4"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          DEVELOPER&apos;S <br /> DICTIONARY
        </h1>
        <p className="text-xl font-medium border-b-3 border-black inline-block pb-1">
          Stop guessing. Start knowing.
        </p>
      </div>

      {/* Inject the Client Component here */}
      <SearchBar />
    </main>
  );
}
