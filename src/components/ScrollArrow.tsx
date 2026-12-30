import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

export function ScrollArrow() {
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const updatePosition = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 120) {
        setAtBottom(false);
        return;
      }
      setAtBottom(window.scrollY >= scrollable - 120);
    };

    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition, { passive: true });
    updatePosition();
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  const handleClick = () => {
    if (atBottom) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={atBottom ? 'Scroll back to top' : 'Scroll to bottom'}
      title={atBottom ? 'Back to top' : 'Scroll to bottom'}
      className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/70 bg-navy-900/95 text-gold-300 shadow-[0_8px_24px_-6px_rgba(8,20,38,0.45)] backdrop-blur-sm transition-[background-color,color,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-gold-300 hover:bg-gold-400 hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
    >
      {atBottom ? (
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      ) : (
        <ArrowDown className="h-5 w-5 scroll-arrow-motion" aria-hidden="true" />
      )}
    </button>
  );
}
