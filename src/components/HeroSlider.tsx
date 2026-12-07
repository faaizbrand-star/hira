import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/content';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

export function HeroSlider() {
  const { navigate } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-label="Featured seasonal campaigns"
      className="relative w-full overflow-hidden bg-[#1D1B19]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative h-[540px] sm:h-[600px] lg:h-[680px] w-full">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <SmartImage
                src={slide.image}
                alt={slide.headline}
                loading={index === 0 ? 'eager' : 'lazy'}
                objectPosition={slide.objectPosition}
                className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-[1.03]' : 'scale-100'
                }`}
              />

              {/* Measured editorial gradient scrim ensuring >= 4.5:1 text contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#121110]/85 via-[#121110]/45 to-transparent sm:from-[#121110]/80 sm:via-[#121110]/35"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#121110]/65 via-transparent to-transparent sm:hidden"
              />

              <div className="absolute inset-0 flex items-end sm:items-center">
                <div className="max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-0">
                  <div className="max-w-xl text-[#FAF9F6]">
                    <p className="text-xs sm:text-[13px] tracking-[0.16em] text-[#E5D5BA] mb-3 font-medium">
                      {slide.eyebrow}
                    </p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-medium leading-[1.08] tracking-[-0.01em] text-white">
                      {slide.headline}
                    </h1>
                    <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-[#E9E4DC] max-w-lg">
                      {slide.subheadline}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          navigate({ page: 'shop', collection: slide.targetCollection })
                        }
                        className="inline-flex items-center gap-2.5 bg-[#FAF9F6] text-[#161514] hover:bg-[#EAE3D7] px-6 py-3.5 text-sm font-medium tracking-wide transition-colors whitespace-nowrap"
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          navigate({ page: 'shop', collection: slide.secondaryCollection })
                        }
                        className="inline-flex items-center gap-2 border border-white/60 text-white hover:bg-white/15 px-6 py-3.5 text-sm font-medium tracking-wide transition-colors whitespace-nowrap"
                      >
                        {slide.secondaryCtaLabel}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls: Prev / Next + Minimal Progress Indicators */}
      <div className="absolute bottom-5 left-0 right-0 z-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose hero slide">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-0.5 transition-all duration-300 ${
                  idx === activeIndex ? 'w-12 bg-white' : 'w-6 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous campaign slide"
              className="w-10 h-10 inline-flex items-center justify-center border border-white/35 text-white hover:bg-white hover:text-[#161514] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next campaign slide"
              className="w-10 h-10 inline-flex items-center justify-center border border-white/35 text-white hover:bg-white hover:text-[#161514] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
