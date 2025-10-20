import { getAllSnippets } from '@/lib/snippets';
import SnippetCard from '@/components/ui/SnippetCard';
import SearchBar from '@/components/ui/SearchBar';
import CustomCursor from '@/components/ui/CustomCursor';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default async function Home() {
  const snippets = await getAllSnippets();

  return (
    <>
      <CustomCursor />
      
      {/* Fixed Background with Grid */}
      <div className="fixed inset-0 z-0">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
        <AnimatedBackground />
      </div>
      
      <main className="relative z-10 min-h-screen bg-transparent text-white">
        {/* Rest of your content... */}
        <section className="max-w-6xl mx-auto px-6 pt-32 pb-20">
          <AnimatedSection>
            <div className="space-y-8">
              <h1 className="text-6xl md:text-8xl font-light tracking-tight">
                Code
                <br />
                <span className="highlight">Snippets</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-400 max-w-2xl font-light">
                A minimal collection of{' '}
                <span className="text-white">useful code patterns</span>
                {' '}for modern developers.
              </p>

              <div className="flex gap-12 pt-8">
                <div>
                  <div className="text-4xl font-light">{snippets.length}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider mt-1">Snippets</div>
                </div>
                <div>
                  <div className="text-4xl font-light">10+</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider mt-1">Languages</div>
                </div>
                <div>
                  <div className="text-4xl font-light">∞</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider mt-1">Free</div>
                </div>
              </div>

              <div className="pt-8">
                <SearchBar />
              </div>
            </div>
          </AnimatedSection>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {snippets.map((snippet, index) => (
              <AnimatedSection key={snippet.id} delay={index * 0.1}>
                <SnippetCard snippet={snippet} />
              </AnimatedSection>
            ))}
          </div>
        </section>

        <footer className="border-t border-[#1a1a1a] py-8">
          <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
            <p>Built with Next.js & Tailwind CSS</p>
          </div>
        </footer>
      </main>
    </>
  );
}
