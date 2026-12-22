import { useEffect, useRef, useState } from 'react';
import { Palette, Pause, Play } from 'lucide-react';
import { ASSETS } from '../data/catalog';

interface EditorialCampaignProps {
  onExploreProducts: () => void;
  onOpenAbout: () => void;
  onNavigatePath: (path: string) => void;
}

export function EditorialCampaign({
  onExploreProducts,
  onOpenAbout,
  onNavigatePath,
}: EditorialCampaignProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const video = videoRef.current;
    if (!video) return;
    if (prefersReduced) {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 md:px-6 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 flex flex-col items-start gap-6">
          <h2 className="font-display font-semibold text-[36px] md:text-[52px] lg:text-[56px] leading-[1.1] tracking-[-1px] text-[#231A0F] text-balance">
            Juicy pigment, zero stickiness.
          </h2>
          <p className="font-body text-[16px] leading-[24px] text-[#584140] max-w-[44ch]">
            Blended with cold-pressed cherry seed oil so color feels like serum. Pair it with our{' '}
            <a
              href="/blog/skincare"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigatePath('/blog/skincare');
              }}
              className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD] hover:decoration-[#7D111B]"
            >
              skincare routine guide
            </a>{' '}
            or save 25% in the{' '}
            <a
              href="/sale"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigatePath('/sale');
              }}
              className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD] hover:decoration-[#7D111B]"
            >
              Christmas Sale
            </a>
            .
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="/shop"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onExploreProducts();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-[#59000C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE]"
            >
              <Palette className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
              <span>Explore products</span>
            </a>

            <a
              href="/about"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onOpenAbout();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D5C4B2] text-[#231A0F] font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-[#F2E0CD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE]"
            >
              <span>About us</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="group relative rounded-[28px] overflow-hidden bg-[#F4F0E8] border-2 border-[#D5C4B2]">
            <video
              ref={videoRef}
              src={ASSETS.campaignVideo}
              poster={ASSETS.editorialLipTint}
              autoPlay
              loop
              muted
              playsInline
              aria-label="Woman applying Cherry lip tint"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-[380px] md:h-[540px] object-cover object-center scale-[1.18]"
            />

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
              className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#FAF6EE]/90 backdrop-blur-sm text-[#231A0F] flex items-center justify-center transition-colors duration-150 hover:bg-[#7D111B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
