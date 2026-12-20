import { useEffect, useReducer, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  CLOSE_SEQUENCE_DURATION_MS,
  OPEN_SEQUENCE_DURATION_MS,
  RECIPIENT_NAME,
  letterStateReducer,
  shouldAutostartFromSearch,
} from './utils/birthdayLogic';
import { romanticAudio } from './utils/romanticAudio';
import { RosePetalCanvas, type RosePetalCanvasHandle } from './components/RosePetalCanvas';
import { EnvelopeStage } from './components/EnvelopeStage';
import { RoseLetterCard } from './components/RoseLetterCard';
import { CornerRoseGarland } from './components/RoseIllustration';

export default function App() {
  const autostart =
    typeof window !== 'undefined' && shouldAutostartFromSearch(window.location.search);

  const [stage, dispatch] = useReducer(
    letterStateReducer,
    autostart ? 'opened' : 'sealed',
  );
  const [instantReveal, setInstantReveal] = useState(autostart);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const canvasRef = useRef<RosePetalCanvasHandle | null>(null);
  const timersRef = useRef<number[]>([]);
  const chimeCountRef = useRef(0);

  const clearScheduledTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  // Sync body data-state attribute for inspection clarity
  useEffect(() => {
    document.body.dataset.state = stage;
  }, [stage]);

  // Clean up timers and music on unmount
  useEffect(() => {
    return () => {
      clearScheduledTimers();
      romanticAudio.stopRomanticMusic();
    };
  }, []);

  const handleOpenLetter = (originX?: number, originY?: number) => {
    if (stage !== 'sealed') return;

    clearScheduledTimers();
    setInstantReveal(false);
    dispatch({ type: 'OPEN' });

    // Romantic audio sequence + gentle music starts on user gesture
    romanticAudio.playEnvelopeOpenSequence();
    if (!romanticAudio.getMusicPlaying()) {
      romanticAudio.startRomanticMusic();
      setIsMusicPlaying(true);
    }

    // Wave 1: Initial burst from the breaking wax seal
    canvasRef.current?.burst(originX, originY, 30);

    // Wave 2: Lush upward bloom timed with the paper rising out of the pocket
    schedule(() => {
      canvasRef.current?.burst(
        window.innerWidth * 0.5,
        window.innerHeight * 0.48,
        28,
      );
    }, 760);

    // Wave 3: Soft side rose shower as the letter hovers forward
    schedule(() => {
      canvasRef.current?.burst(
        window.innerWidth * 0.28,
        window.innerHeight * 0.36,
        16,
      );
      canvasRef.current?.burst(
        window.innerWidth * 0.72,
        window.innerHeight * 0.36,
        16,
      );
    }, 1350);

    // Transition to the full readable unfolded letter card after the full theatrical rise
    schedule(() => {
      dispatch({ type: 'FINISH_OPENING' });
    }, OPEN_SEQUENCE_DURATION_MS);
  };

  const handleCloseLetter = () => {
    if (stage !== 'opened') return;

    clearScheduledTimers();
    setInstantReveal(false);
    dispatch({ type: 'CLOSE' });

    romanticAudio.playEnvelopeCloseSequence();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Soft petal flutter as the paper glides back down into the envelope
    schedule(() => {
      canvasRef.current?.burst(
        window.innerWidth * 0.5,
        window.innerHeight * 0.42,
        18,
      );
    }, 450);

    // Complete reseal animation
    schedule(() => {
      dispatch({ type: 'FINISH_CLOSING' });
    }, CLOSE_SEQUENCE_DURATION_MS);
  };

  const handleShowerRoses = (originX?: number, originY?: number) => {
    romanticAudio.playPetalShowerBurst();
    canvasRef.current?.burst(originX, originY, 40);
  };

  const handleToggleMusic = () => {
    const playing = romanticAudio.toggleRomanticMusic();
    setIsMusicPlaying(playing);
  };

  // Gentle interactive blossom when tapping empty rose garden background
  const handleStageTap = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, article, input, textarea')) {
      return;
    }
    chimeCountRef.current += 1;
    romanticAudio.playPetalChime(chimeCountRef.current);
    canvasRef.current?.burst(e.clientX, e.clientY, 12);
  };

  return (
    <div
      onClick={handleStageTap}
      className="relative flex min-h-screen flex-col overflow-x-hidden bg-gradient-to-br from-[#FDEBF1] via-[#FDF2F5] to-[#F7D7E2] text-[#3B1221]"
    >
      {/* Decorative Pink Rose Corner Garlands properly anchored to all 4 viewport corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <CornerRoseGarland className="absolute -top-6 -left-6 w-40 opacity-75 sm:w-52 md:w-60" />
        <CornerRoseGarland className="absolute -top-6 -right-6 w-40 -scale-x-100 opacity-55 sm:w-52 md:w-56" />
        <CornerRoseGarland className="absolute -bottom-6 -left-6 w-40 -scale-y-100 opacity-75 sm:w-52 md:w-60" />
        <CornerRoseGarland className="absolute -bottom-6 -right-6 w-40 -scale-x-100 -scale-y-100 opacity-75 sm:w-52 md:w-60" />
      </div>

      {/* Ambient Falling Rose Petals & Sparkles Canvas */}
      <RosePetalCanvas
        ref={canvasRef}
        intense={stage === 'opening' || stage === 'opened' || stage === 'closing'}
      />

      {/* Clean Compact Top Bar */}
      <header className="relative z-30">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <a
            href="#top"
            dir="ltr"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="whitespace-nowrap shrink-0 font-display-en text-2xl font-semibold italic tracking-[0.06em] text-[#B32650] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B32650]"
          >
            {RECIPIENT_NAME}
          </a>

          <span className="hidden whitespace-nowrap shrink-0 font-editorial-ar text-sm text-[#763A4E] sm:inline">
            عيد ميلاد سعيد يا إيما
          </span>

          <button
            type="button"
            onClick={handleToggleMusic}
            aria-pressed={isMusicPlaying}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-[#8B2C4A]/22 bg-[#FFF9FB]/95 px-4 py-2 font-editorial-ar text-sm font-bold text-[#3B1221] transition-colors duration-200 hover:bg-[#FCE8EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B32650]"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4 text-[#B32650]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#763A4E]" aria-hidden="true" />
            )}
            <span>{isMusicPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="relative z-20 flex-1">
        {stage !== 'opened' ? (
          <EnvelopeStage stage={stage} onOpen={handleOpenLetter} />
        ) : (
          <RoseLetterCard
            instantReveal={instantReveal}
            onShowerRoses={handleShowerRoses}
            onReplay={handleCloseLetter}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-20 px-6 py-5 text-center">
        <p className="font-editorial-ar text-sm text-[#763A4E]">
          صُمّمت بكل محبة وورود لـ{' '}
          <span dir="ltr" className="font-display-en text-base italic text-[#B32650]">
            Emma
          </span>
        </p>
      </footer>
    </div>
  );
}
