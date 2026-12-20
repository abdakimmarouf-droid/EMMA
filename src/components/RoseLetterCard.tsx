import { RotateCcw, Sparkles } from 'lucide-react';
import {
  BIRTHDAY_LINES,
  RECIPIENT_NAME,
} from '../utils/birthdayLogic';
import { RoseBlossom } from './RoseIllustration';

interface RoseLetterCardProps {
  instantReveal: boolean;
  onShowerRoses: (originX?: number, originY?: number) => void;
  onReplay: () => void;
}

export function RoseLetterCard({
  instantReveal,
  onShowerRoses,
  onReplay,
}: RoseLetterCardProps) {
  const handleShowerClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onShowerRoses(rect.left + rect.width / 2, rect.top);
  };

  return (
    <section
      id="letter"
      aria-label="رسالة عيد الميلاد إلى Emma"
      className="relative mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-4xl items-center justify-center px-6 py-12 sm:py-16"
    >
      <div className="animate-letter-reveal relative w-full">
        {/* Corner botanical SVG roses framing the unfolded letter card */}
        <div
          aria-hidden="true"
          className="animate-soft-sway pointer-events-none absolute -top-10 -right-6 z-0 sm:-top-12 sm:-right-12"
        >
          <RoseBlossom size={112} className="drop-shadow-md sm:h-[136px] sm:w-[136px]" />
        </div>
        <div
          aria-hidden="true"
          className="animate-soft-sway pointer-events-none absolute -bottom-10 -left-6 z-0 sm:-bottom-12 sm:-left-12"
          style={{ animationDelay: '2.1s' }}
        >
          <RoseBlossom
            size={104}
            outer="#F8C8D7"
            mid="#EA94B0"
            inner="#D2527C"
            core="#961D42"
            className="rotate-[160deg] drop-shadow-md sm:h-[128px] sm:w-[128px]"
          />
        </div>

        {/* Centered Handmade Blush Letter Card */}
        <article className="paper-grain relative z-10 mx-auto w-full rounded-2xl border border-[#8B2C4A]/18 bg-[#FFF9FB]/98 p-8 shadow-rose-velvet sm:p-12 md:p-16">
          {/* Delicate rose-gold ornamental corner lines */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 h-8 w-8 border-t border-l border-[#C89B54]/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 h-8 w-8 border-t border-r border-[#C89B54]/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 border-b border-l border-[#C89B54]/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 border-b border-r border-[#C89B54]/60"
          />

          {/* Clean unboxed metadata header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8B2C4A]/12 pb-5">
            <div className="flex items-center gap-2 font-editorial-ar text-sm text-[#763A4E] sm:text-base">
              <span>رسالة عيد ميلاد</span>
              <span aria-hidden="true" className="text-[#C89B54]">
                ·
              </span>
              <span>مليئة بالورود والمحبة</span>
            </div>
            <span
              dir="ltr"
              className="font-display-en text-sm italic tracking-wide text-[#9A4F67] sm:text-base"
            >
              With all my love
            </span>
          </div>

          {/* English Birthday Letter Prose (LTR so punctuation renders naturally) */}
          <div dir="ltr" className="mx-auto mt-10 max-w-2xl text-center sm:mt-12">
            <p className="font-display-en text-xl italic text-[#763A4E] sm:text-2xl">
              Dearest{' '}
              <span className="font-semibold not-italic tracking-[0.06em] text-[#B32650]">
                {RECIPIENT_NAME}
              </span>
              ,
            </p>

            {/* Headline */}
            <h1
              className={`mt-4 font-display-en text-5xl font-semibold italic leading-[1.12] text-[#B32650] sm:text-6xl ${
                instantReveal ? '' : 'animate-poetic-line'
              }`}
              style={instantReveal ? undefined : { animationDelay: '120ms' }}
            >
              {BIRTHDAY_LINES[0]}
            </h1>

            {/* Delicate floral divider */}
            <div
              aria-hidden="true"
              className="mx-auto my-7 flex items-center justify-center gap-3"
            >
              <span className="h-px w-16 bg-[#C89B54]/55" />
              <RoseBlossom size={32} />
              <span className="h-px w-16 bg-[#C89B54]/55" />
            </div>

            {/* Exact requested birthday message body — preserved verbatim */}
            <div className="space-y-3 font-display-en text-2xl leading-[1.68] text-[#3B1221] sm:text-[1.75rem] sm:leading-[1.72]">
              <p
                className={instantReveal ? '' : 'animate-poetic-line'}
                style={instantReveal ? undefined : { animationDelay: '340ms' }}
              >
                {BIRTHDAY_LINES[1]}
              </p>
              <p
                className={instantReveal ? '' : 'animate-poetic-line'}
                style={instantReveal ? undefined : { animationDelay: '580ms' }}
              >
                {BIRTHDAY_LINES[2]} {BIRTHDAY_LINES[3]}
              </p>
            </div>

            {/* Quiet Signature */}
            <p
              className={`mt-9 font-display-en text-xl italic text-[#763A4E] ${
                instantReveal ? '' : 'animate-poetic-line'
              }`}
              style={instantReveal ? undefined : { animationDelay: '820ms' }}
            >
              Wishing you the loveliest birthday, Emma
            </p>
          </div>

          {/* Working Interactive Letter Controls */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 border-t border-[#8B2C4A]/12 pt-7">
            <button
              type="button"
              onClick={handleShowerClick}
              className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#B32650] px-7 py-3 font-editorial-ar text-base font-bold text-[#FFF9FB] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#961D42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B32650] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9FB]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>نثر المزيد من الورود</span>
            </button>

            <button
              type="button"
              onClick={onReplay}
              className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-[#8B2C4A]/25 bg-transparent px-6 py-3 font-editorial-ar text-base text-[#5E2338] transition-colors duration-200 hover:bg-[#FCE8EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B32650] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9FB]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>إغلاق وإعادة الرسالة</span>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
