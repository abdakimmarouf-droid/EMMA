import { useEffect, useState } from 'react';
import { MailOpen } from 'lucide-react';
import { type LetterStage, RECIPIENT_NAME } from '../utils/birthdayLogic';
import { RoseBlossom, WaxSealRoseEmblem } from './RoseIllustration';

interface EnvelopeStageProps {
  stage: LetterStage;
  onOpen: (originX?: number, originY?: number) => void;
}

type OpeningPhase = 'idle' | 'seal' | 'flap' | 'rise';
type ClosingPhase = 'idle' | 'drop' | 'flap-close' | 'reseal';

export function EnvelopeStage({ stage, onOpen }: EnvelopeStageProps) {
  const [openPhase, setOpenPhase] = useState<OpeningPhase>('idle');
  const [closePhase, setClosePhase] = useState<ClosingPhase>('idle');

  const isOpening = stage === 'opening';
  const isClosing = stage === 'closing';
  const isBusy = isOpening || isClosing;

  // Timed choreographed sub-phases for dramatic paper rise (opening)
  useEffect(() => {
    if (!isOpening) {
      setOpenPhase('idle');
      return;
    }
    setOpenPhase('seal');
    const t1 = window.setTimeout(() => setOpenPhase('flap'), 260);
    const t2 = window.setTimeout(() => setOpenPhase('rise'), 760);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isOpening]);

  // Timed choreographed sub-phases for smooth paper slide down (closing)
  useEffect(() => {
    if (!isClosing) {
      setClosePhase('idle');
      return;
    }
    setClosePhase('drop');
    const t1 = window.setTimeout(() => setClosePhase('flap-close'), 920);
    const t2 = window.setTimeout(() => setClosePhase('reseal'), 1420);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isClosing]);

  const handleOpenClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isBusy) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onOpen(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  // Visual flags for each mechanical layer of the envelope
  const isFlapOpen =
    (isOpening && (openPhase === 'flap' || openPhase === 'rise')) ||
    (isClosing && closePhase === 'drop');

  const isPaperRising = isOpening && openPhase === 'rise';
  const isPaperLowering = isClosing && (closePhase === 'drop' || closePhase === 'flap-close' || closePhase === 'reseal');
  const showWaxSealBreaking = isOpening && openPhase !== 'idle';
  const showWaxSealReappearing = isClosing && closePhase === 'reseal';
  const showWaxSealHiddenDuringClose = isClosing && closePhase !== 'reseal';

  const statusLabel = isOpening
    ? openPhase === 'rise'
      ? 'الرسالة ترتفع الآن...'
      : 'جارٍ فتح الرسالة...'
    : isClosing
      ? closePhase === 'drop'
        ? 'الرسالة تعود داخل الظرف...'
        : 'جارٍ إغلاق الظرف...'
      : 'افتحي الرسالة';

  return (
    <section
      aria-label="الرسالة المغلقة"
      className="envelope-stage-card relative mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-5xl flex-col items-center justify-center px-6 py-10 text-center"
    >
      {/* Poetic quiet kicker */}
      <p
        className={`font-editorial-ar text-sm tracking-wide text-[#763A4E] transition-opacity duration-500 md:text-base ${
          isPaperRising ? 'opacity-30' : 'opacity-100'
        }`}
      >
        رسالة خاصة مملوءة بالورود
        <span className="mx-2 text-[#C89B54]" aria-hidden="true">
          ·
        </span>
        بمناسبة عيد ميلادكِ
      </p>

      {/* Main Heading */}
      <h1
        className={`mt-3 font-editorial-ar text-4xl font-bold leading-tight text-[#3B1221] transition-opacity duration-500 sm:text-5xl md:text-6xl ${
          isPaperRising ? 'opacity-25' : 'opacity-100'
        }`}
        style={{ textWrap: 'balance' }}
      >
        إلى{' '}
        <span
          dir="ltr"
          className="font-display-en inline-block font-semibold italic tracking-[0.06em] text-[#B32650]"
        >
          {RECIPIENT_NAME}
        </span>
      </h1>

      <p
        className={`relative z-20 mt-3 max-w-md font-editorial-ar text-base leading-relaxed text-[#6E3448] transition-opacity duration-500 md:text-lg ${
          isBusy ? 'opacity-40' : 'opacity-100'
        }`}
      >
        المسي الختم الوردي لفتح رسالتكِ والاستمتاع بتأثيرات الورود والموسيقى الهادئة.
      </p>

      {/* Tactile 3D Sealed Blush Envelope framed by inline SVG pink roses */}
      <div className="relative mt-20 w-full max-w-[420px] sm:mt-24 sm:max-w-[470px]">
        {/* Expanding warm pink-gold radiant glow when opening */}
        {isOpening && (
          <div
            aria-hidden="true"
            className="animate-envelope-aura pointer-events-none absolute -inset-12 z-0 rounded-full bg-gradient-to-tr from-[#F7B6CB]/60 via-[#FFF2F6]/70 to-[#E8C589]/45 blur-2xl"
          />
        )}

        {/* Top-right blooming SVG rose cluster */}
        <div
          aria-hidden="true"
          className="animate-soft-sway pointer-events-none absolute -top-11 -right-8 z-0 sm:-top-14 sm:-right-14"
        >
          <RoseBlossom size={124} className="drop-shadow-md sm:h-[144px] sm:w-[144px]" />
        </div>

        {/* Bottom-left blooming SVG rose cluster */}
        <div
          aria-hidden="true"
          className="animate-soft-sway pointer-events-none absolute -bottom-10 -left-8 z-0 sm:-bottom-12 sm:-left-14"
          style={{ animationDelay: '1.8s' }}
        >
          <RoseBlossom
            size={108}
            outer="#F8C8D7"
            mid="#EA94B0"
            inner="#D2527C"
            core="#961D42"
            className="rotate-[140deg] drop-shadow-md sm:h-[126px] sm:w-[126px]"
          />
        </div>

        {/* Envelope Container */}
        <div
          className={`envelope-perspective relative z-10 mx-auto w-full transition-transform duration-500 ${
            isBusy ? '' : 'hover:-translate-y-1'
          }`}
        >
          {/* Ambient glow underneath */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 -bottom-5 h-10 rounded-full bg-[#B32650]/18 blur-xl"
          />

          {/* Main Envelope Body */}
          <div className="relative aspect-[16/10] w-full overflow-visible rounded-lg bg-gradient-to-br from-[#F5CBD7] via-[#EFAFC2] to-[#E293AC] shadow-rose-velvet">
            {/* Inner pocket dark blush lining */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-[#CF7994] to-[#E49CB2]" />

            {/* Rising & Lowering Letter Paper Card */}
            <div
              data-testid="envelope-paper"
              className={`paper-grain absolute inset-x-[6%] top-[6%] bottom-[8%] flex flex-col items-center justify-center rounded-md border border-[#D8B2A4]/55 bg-[#FFF9FB] px-6 text-center shadow-lg ${
                isPaperRising
                  ? 'animate-paper-rise-out z-30 shadow-rose-velvet'
                  : isPaperLowering
                    ? closePhase === 'drop'
                      ? 'animate-paper-slide-down z-30'
                      : 'translate-y-0 scale-[0.94] opacity-95 z-10'
                    : 'translate-y-0 scale-[0.94] opacity-95 z-10'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 border-t border-l border-[#C89B54]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 h-4 w-4 border-t border-r border-[#C89B54]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b border-l border-[#C89B54]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 border-b border-r border-[#C89B54]/60"
              />

              <span
                dir="ltr"
                className="font-display-en text-sm italic text-[#763A4E] sm:text-base"
              >
                Dearest Emma,
              </span>
              <span
                dir="ltr"
                className="mt-1 font-display-en text-2xl font-semibold italic text-[#B32650] sm:text-3xl"
              >
                Happy Birthday!
              </span>
              <span className="mt-2 h-px w-16 bg-[#C89B54]/65" aria-hidden="true" />
              <span
                dir="ltr"
                className="mt-2 max-w-[260px] font-display-en text-xs leading-relaxed text-[#5C1A31] sm:text-sm"
              >
                Every year, I feel so lucky to have you in my life…
              </span>
            </div>

            {/* Bottom & Side Envelope Folds (front pocket masking the tucked paper) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-lg"
            >
              <div
                className="absolute inset-y-0 left-0 w-1/2"
                style={{
                  clipPath: 'polygon(0 0, 100% 52%, 0 100%)',
                  background: 'linear-gradient(125deg, #F4C4D2 0%, #E79FB5 100%)',
                }}
              />
              <div
                className="absolute inset-y-0 right-0 w-1/2"
                style={{
                  clipPath: 'polygon(100% 0, 0 52%, 100% 100%)',
                  background: 'linear-gradient(235deg, #F5CBD7 0%, #E498AF 100%)',
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                  background: 'linear-gradient(0deg, #F8D3DD 0%, #EDABC0 100%)',
                }}
              />
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  clipPath: 'polygon(0 100%, 50% 48%, 100% 100%, 100% 99.4%, 50% 47.4%, 0 99.4%)',
                  background: '#9E3354',
                }}
              />
            </div>

            {/* Delicate recipient label on lower envelope front */}
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-4 z-40 transition-opacity duration-500 sm:bottom-5 ${
                isPaperRising ? 'opacity-20' : 'opacity-100'
              }`}
            >
              <span
                dir="ltr"
                className="font-display-en text-lg italic tracking-wide text-[#5C1A31] sm:text-xl"
              >
                To: Emma
              </span>
            </div>

            {/* 3D Top Flap */}
            <div
              aria-hidden="true"
              className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 h-[56%] ${
                isFlapOpen ? 'envelope-flap--open z-0' : 'z-40'
              }`}
            >
              <div
                className="h-full w-full rounded-t-lg"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background: 'linear-gradient(180deg, #FCE2EA 0%, #F1B6C8 100%)',
                  filter: 'drop-shadow(0 6px 8px rgba(128, 30, 62, 0.14))',
                }}
              />
            </div>

            {/* Interactive Embossed Crimson Rose Wax Seal (Pure Vector SVG) */}
            <button
              type="button"
              onClick={handleOpenClick}
              disabled={isBusy}
              aria-label="افتحي الرسالة عبر كسر الختم الوردي"
              className={`group absolute left-1/2 top-[50%] z-50 flex h-[84px] w-[84px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B32650] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FDF2F5] sm:h-[94px] sm:w-[94px] ${
                showWaxSealBreaking
                  ? 'animate-wax-seal-open pointer-events-none'
                  : showWaxSealReappearing
                    ? 'animate-wax-seal-close pointer-events-none'
                    : showWaxSealHiddenDuringClose
                      ? 'pointer-events-none -translate-x-1/2 -translate-y-1/2 scale-75 opacity-0'
                      : '-translate-x-1/2 -translate-y-1/2 transition-transform duration-200 hover:scale-105 active:scale-95'
              }`}
            >
              <span
                aria-hidden="true"
                className="animate-seal-halo absolute -inset-2 rounded-full bg-[#C89B54]/30 blur-md"
              />
              <span className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-[#E6C994]/80 bg-gradient-to-br from-[#BC2D56] via-[#961D42] to-[#6E0E2C] shadow-lg">
                <WaxSealRoseEmblem className="h-[82%] w-[82%] transition-transform duration-300 group-hover:scale-105" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Clear Primary Action Button */}
      <div className="relative z-20 mt-14 sm:mt-16">
        <button
          type="button"
          onClick={handleOpenClick}
          disabled={isBusy}
          className="inline-flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-full bg-[#B32650] px-8 py-3.5 font-editorial-ar text-lg font-bold text-[#FFF9FB] shadow-rose-velvet transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#961D42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B32650] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF2F5] active:translate-y-0 disabled:cursor-wait disabled:opacity-85"
        >
          <MailOpen className="h-5 w-5" aria-hidden="true" />
          <span>{statusLabel}</span>
        </button>
      </div>
    </section>
  );
}
