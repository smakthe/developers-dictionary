export default function Loading() {
  return (
    <main className="min-h-screen p-8 md:p-24 max-w-4xl mx-auto flex flex-col items-center">
      
      {/* Back Button Skeleton */}
      <div className="w-full mb-8">
        <div className="w-40 h-12 bg-gray-200 border-3 border-black shadow-neo animate-pulse"></div>
      </div>

      {/* Main Card Skeleton */}
      <div className="w-full bg-white border-3 border-black shadow-neo p-8 md:p-12">
        
        {/* Title and Badge Skeleton */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 w-full">
          <div className="h-16 md:h-20 bg-gray-200 border-3 border-black animate-pulse w-3/4 md:w-1/2"></div>
          <div className="h-10 w-24 bg-gray-200 border-3 border-black animate-pulse transform rotate-2"></div>
        </div>

        {/* Paragraph Skeleton */}
        <div className="space-y-4 mb-12 w-full">
          <div className="h-6 bg-gray-200 border-2 border-black animate-pulse w-full"></div>
          <div className="h-6 bg-gray-200 border-2 border-black animate-pulse w-full"></div>
          <div className="h-6 bg-gray-200 border-2 border-black animate-pulse w-5/6"></div>
          <div className="h-6 bg-gray-200 border-2 border-black animate-pulse w-4/6"></div>
        </div>

        {/* Code Block Skeleton */}
        <div className="mb-8 w-full">
          <div className="h-8 w-48 bg-gray-200 border-2 border-black animate-pulse mb-4"></div>
          <div className="h-32 bg-gray-200 border-3 border-black animate-pulse w-full"></div>
        </div>

      </div>
    </main>
  );
}