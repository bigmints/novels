import React from 'react';
import { BookOpen, ChevronRight, Library } from 'lucide-react';
import './index.css';

const novels = [
  {
    title: "The Ghost of Fort Kochi",
    description: "A haunting tale of love, loss, and secrets buried beneath the ancient walls of a coastal fortress.",
    link: "/novels/the-ghost-of-fort-kochi/",
    category: "Mystery/Supernatural"
  },
];

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-library-dark text-library-paper py-12 px-6 text-center border-b-4 border-library-gold">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-4">
            <Library size={48} className="text-library-gold" />
          </div>
          <h1 className="text-5xl font-serif font-bold mb-4 tracking-tight">The Grand Archive</h1>
          <p className="text-xl italic text-gray-300 max-w-2xl mx-auto">
            A curated collection of timeless tales and forgotten chronicles.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-serif font-semibold mb-12 text-center text-library-ink">
            Available Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {novels.map((novel, index) => (
              <a
                key={index}
                href={novel.link}
                className="group bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:border-library-gold transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <BookOpen className="text-library-gold" size={24} />
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                      {novel.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-library-gold transition-colors">
                    {novel.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {novel.description}
                  </p>
                </div>
                <div className="flex items-center text-library-gold font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  Read Story <ChevronRight size={18} className="ml-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-library-ink text-gray-400 py-8 px-6 text-center border-t border-gray-800">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} The Grand Archive. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
