import { connectDB } from "@/lib/mongodb";
import Term from "@/models/Term";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ term: string }>;
}): Promise<Metadata> {
  await connectDB();
  const resolvedParams = await params;
  const decodedTerm = decodeURIComponent(resolvedParams.term);

  const termData = await Term.findOne({
    term: { $regex: new RegExp(`^${decodedTerm}$`, "i") },
  });

  if (!termData) {
    return {
      title: "Term Not Found | Developer's Dictionary",
    };
  }

  // Create a concise description by truncating the definition if it's too long
  const description =
    termData.definition.length > 155
      ? `${termData.definition.substring(0, 155)}...`
      : termData.definition;

  return {
    title: `${termData.term} - ${termData.category} | Developer's Dictionary`,
    description,
    openGraph: {
      title: `${termData.term} | Developer's Dictionary`,
      description,
      type: "website",
    },
  };
}

export default async function TermPage({
  params,
}: {
  params: Promise<{ term: string }>;
}) {
  await connectDB();

  const resolvedParams = await params;
  const decodedTerm = decodeURIComponent(resolvedParams.term);

  const termData = await Term.findOne({
    term: { $regex: new RegExp(`^${decodedTerm}$`, "i") },
  });

  if (!termData) {
    notFound();
  }

  return (
    <main className="min-h-screen p-8 md:p-24 max-w-4xl mx-auto flex flex-col items-center">
      {/* Back Button */}
      <div className="w-full mb-8">
        <Link
          href="/"
          className="inline-block border-3 border-black px-4 py-2 font-bold shadow-neo hover:shadow-neo-hover hover:translate-y-[2px] hover:translate-x-[2px] transition-all bg-white"
        >
          ← BACK TO SEARCH
        </Link>
      </div>

      {/* The Main Term Card */}
      <div className="w-full bg-white border-3 border-black shadow-neo p-8 md:p-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1
            className="text-5xl md:text-6xl font-bold tracking-tighter"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {termData.term}
          </h1>
          <span className="text-sm md:text-base font-bold uppercase px-4 py-2 bg-neo-pink text-white border-3 border-black shadow-neo-hover transform rotate-2">
            {termData.category}
          </span>
        </div>

        <p className="text-xl leading-relaxed mb-8 font-medium">
          {termData.definition}
        </p>

        {/* Render Code Snippet if it exists and isn't "None" */}
        {termData.codeSnippet && termData.codeSnippet !== "None" && (
          <div className="mb-8">
            <h3 className="font-bold text-xl mb-2 flex items-center gap-2">
              <span className="bg-neo-blue w-4 h-4 inline-block border-2 border-black"></span>
              EXAMPLE
            </h3>
            <pre className="bg-[#1A1A1A] text-[#F7F7F7] p-6 border-3 border-black overflow-x-auto shadow-neo-hover">
              <code style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                {termData.codeSnippet}
              </code>
            </pre>
          </div>
        )}

        {/* Render Related Terms if they exist */}
        {termData.relatedTerms && termData.relatedTerms.length > 0 && (
          <div className="border-t-3 border-black pt-6 mt-8">
            <h3 className="font-bold text-xl mb-4">RELATED CONCEPTS</h3>
            <div className="flex flex-wrap gap-3">
              {termData.relatedTerms.map((related: string, index: number) => (
                <Link
                  href={`/term/${encodeURIComponent(related.trim())}`}
                  key={index}
                  className="bg-neo-yellow border-3 border-black px-4 py-2 font-bold text-sm shadow-neo hover:shadow-neo-hover hover:translate-y-[2px] hover:translate-x-[2px] transition-all"
                >
                  {related.trim()}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
