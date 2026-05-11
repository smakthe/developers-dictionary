"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SEARCH_TERMS } from "./SearchTerms";

interface Term {
  _id: string;
  term: string;
  category: string;
  definition: string;
}

const categories = Object.keys(SEARCH_TERMS) as (keyof typeof SEARCH_TERMS)[];

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Term[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // New state for keyboard navigation
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const searchCache = useRef<Record<string, Term[]>>({});

  // State for placeholder typing animation
  const [placeholderText, setPlaceholderText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [currentTerm, setCurrentTerm] = useState(
    () => SEARCH_TERMS[categories[0]][0],
  );

  useEffect(() => {
    const typingSpeed = isDeleting ? 25 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (placeholderText.length < currentTerm.length) {
          setPlaceholderText(currentTerm.slice(0, placeholderText.length + 1));
        } else {
          // Pause when word is completely typed before deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (placeholderText.length > 0) {
          setPlaceholderText(currentTerm.slice(0, placeholderText.length - 1));
        } else {
          // Move to the next term when fully deleted
          setIsDeleting(false);

          // Hash function logic to pick the farthest category
          const numCategories = categories.length;
          const nextCategoryIndex =
            (categoryIndex + Math.floor(numCategories / 2)) % numCategories;
          setCategoryIndex(nextCategoryIndex);

          const nextCategory = categories[nextCategoryIndex];
          const termsInCategory = SEARCH_TERMS[nextCategory];
          const randomTerm =
            termsInCategory[Math.floor(Math.random() * termsInCategory.length)];

          setCurrentTerm(randomTerm);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [placeholderText, isDeleting, currentTerm, categoryIndex]);

  useEffect(() => {
    if (query.trim() === "") {
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      // 1. Check if we already have this query in our local memory cache
      if (searchCache.current[query]) {
        setResults(searchCache.current[query]);
        setHasSearched(true);
        setSelectedIndex(-1);
        return;
      }

      setIsSearching(true);
      try {
        const res = await fetch(`/api/terms/search?q=${query}`);
        if (res.ok) {
          const data = await res.json();
          // 2. Save the result to our local cache
          searchCache.current[query] = data;
          
          setResults(data);
          setHasSearched(true);
          setSelectedIndex(-1); // Reset selection on new search
        }
      } catch (error) {
        console.error("Error fetching search results:", error);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  // Handle Keyboard Arrows and Enter Key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault();
      const selectedTerm = results[selectedIndex].term;
      router.push(`/term/${encodeURIComponent(selectedTerm)}`);
    }
  };

  return (
    <div className="w-full relative flex flex-col items-center">
      {/* The Input Field */}
      <div className="w-full relative flex items-center z-20">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            if (val.trim() === "") {
              setResults([]);
              setHasSearched(false);
              setSelectedIndex(-1);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={`Search '${placeholderText}'`}
          className="w-full text-lg md:text-xl p-4 md:p-6 border-3 border-black shadow-neo focus:outline-none focus:shadow-neo-hover focus:translate-y-[2px] focus:translate-x-[2px] transition-all duration-150 bg-white"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        />
        <button className="absolute right-2 top-2 bottom-2 bg-neo-yellow border-3 border-black px-6 font-bold text-lg shadow-neo hover:shadow-neo-hover hover:translate-y-[2px] hover:translate-x-[2px] transition-all duration-150 hidden md:block">
          SEARCH
        </button>
      </div>

      {/* The Results Dropdown */}
      {results.length > 0 && (
        <div className="absolute top-[80px] w-full bg-white border-3 border-black shadow-neo z-10 flex flex-col max-h-[400px] overflow-y-auto">
          {results.map((item, index) => (
            <Link
              href={`/term/${encodeURIComponent(item.term)}`}
              key={item._id}
              onMouseEnter={() => setSelectedIndex(index)}
              className={`p-4 border-b-2 border-black cursor-pointer transition-colors block ${
                selectedIndex === index
                  ? "bg-neo-yellow"
                  : "hover:bg-neo-yellow"
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <h3
                  className="font-bold text-lg"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {item.term}
                </h3>
                <span className="text-xs font-bold uppercase px-2 py-1 bg-black text-white">
                  {item.category}
                </span>
              </div>
              <p className="text-sm line-clamp-2">{item.definition}</p>
            </Link>
          ))}
        </div>
      )}

      {/* Loading State Indicator */}
      {isSearching && results.length === 0 && (
        <div className="absolute top-[80px] w-full bg-white border-3 border-black p-4 text-center font-bold z-10 shadow-neo animate-pulse">
          Searching the database...
        </div>
      )}

      {/* Empty State / No Results */}
      {!isSearching &&
        hasSearched &&
        results.length === 0 &&
        query.trim() !== "" && (
          <div className="absolute top-[80px] w-full bg-neo-pink text-white border-3 border-black p-6 text-center font-bold z-10 shadow-neo">
            <p className="text-xl">No results found for &quot;{query}&quot;</p>
            <p className="text-sm mt-2 font-medium">
              Try searching for a different concept or check your spelling.
            </p>
          </div>
        )}
    </div>
  );
}
