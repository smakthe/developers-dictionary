export default function About() {
  return (
    <main className="min-h-screen p-8 md:p-24 max-w-4xl mx-auto flex flex-col items-center">
      <div className="w-full bg-white border-3 border-black shadow-neo p-8 md:p-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1
            className="text-4xl md:text-5xl font-bold tracking-tighter"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            ABOUT DEVELOPER&apos;S DICTIONARY
          </h1>
          <span className="text-sm md:text-base font-bold uppercase px-4 py-2 bg-neo-yellow text-black border-3 border-black shadow-neo-hover transform -rotate-2">
            INFO
          </span>
        </div>

        <p className="text-xl leading-relaxed mb-8 font-medium">
          The Developer&apos;s Dictionary is your go-to app for exploring
          keywords related to software development and their definitions.
          <br />
          Designed for software & web developers, it features:
        </p>

        <ul className="space-y-4 mb-8 text-lg font-medium">
          <li className="flex items-start gap-3">
            <span className="bg-neo-blue w-6 h-6 border-2 border-black inline-block flex-shrink-0 mt-1 shadow-sm"></span>
            <span>Interactive and user-friendly interface.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="bg-neo-pink w-6 h-6 border-2 border-black inline-block flex-shrink-0 mt-1 shadow-sm"></span>
            <span>Dynamic animated search bar for term discovery.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="bg-neo-yellow w-6 h-6 border-2 border-black inline-block flex-shrink-0 mt-1 shadow-sm"></span>
            <span>Curated database of software development terminology.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="bg-[#00FF41] w-6 h-6 border-2 border-black inline-block flex-shrink-0 mt-1 shadow-sm"></span>
            <span>Responsive design for use on all devices.</span>
          </li>
        </ul>

        <div className="border-t-3 border-black pt-8 mt-8">
          <p className="text-lg font-medium mb-4">
            Thank you for using the Developer&apos;s Dictionary! Hope it
            enhances your learning experience.
          </p>
          <p className="text-lg font-bold">
            For more information about me click{" "}
            <a
              href="https://smakthe.netlify.app"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-neo-pink text-white px-3 py-1 border-2 border-black shadow-neo hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all ml-1"
            >
              here
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
