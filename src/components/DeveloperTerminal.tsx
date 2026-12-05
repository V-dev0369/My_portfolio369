import { RotateCcw, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';

const TERMINAL_LINES = [
  'Initializing Python environment.',
  'Exploring AI technologies.',
  'Building intelligent applications.',
  'Status: Always Learning.',
];

/**
 * Interactive developer terminal with realistic typing animation,
 * blinking cursor, replay button, and reduced-motion support.
 */
export function DeveloperTerminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setLineIndex(TERMINAL_LINES.length);
      setCharIndex(0);
      return;
    }

    setLineIndex(0);
    setCharIndex(0);
  }, [replayKey]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || lineIndex >= TERMINAL_LINES.length) return;

    const currentLine = TERMINAL_LINES[lineIndex];
    const isLineComplete = charIndex >= currentLine.length;

    const delay = isLineComplete ? 420 : 28;
    const timer = window.setTimeout(() => {
      if (isLineComplete) {
        setLineIndex((prev) => prev + 1);
        setCharIndex(0);
      } else {
        setCharIndex((prev) => prev + 1);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [lineIndex, charIndex, replayKey]);

  const isDone = lineIndex >= TERMINAL_LINES.length;

  return (
    <div className="mt-6 w-full max-w-[420px] mx-auto rounded-2xl border border-white/10 bg-[#0D1425]/90 shadow-xl backdrop-blur-sm">
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
            <Terminal className="h-3 w-3 text-[#6366F1]" />
            varad@dev:~
          </span>
        </div>

        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          aria-label="Replay terminal typing"
          title="Replay"
          className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#080D1B] px-2 py-1 font-mono text-[10px] text-[#94A3B8] transition-colors hover:border-[#6366F1]/50 hover:text-[#F8FAFC]"
        >
          <RotateCcw className="h-2.5 w-2.5" />
          <span>Replay</span>
        </button>
      </div>

      {/* Terminal Output */}
      <div className="min-h-[116px] space-y-1.5 px-4 py-3.5 font-mono text-xs leading-relaxed">
        {TERMINAL_LINES.map((line, idx) => {
          if (idx > lineIndex) return null;
          const text = idx === lineIndex ? line.slice(0, charIndex) : line;
          const showCursor = !isDone && idx === lineIndex;
          const isStatus = idx === TERMINAL_LINES.length - 1;

          return (
            <div key={line} className="flex items-start gap-2">
              <span className="select-none text-[#6366F1]">$</span>
              <span className={isStatus ? 'text-emerald-300' : 'text-[#F8FAFC]/90'}>
                {text}
                {showCursor && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-[#38BDF8] align-middle"
                  />
                )}
              </span>
            </div>
          );
        })}
        {isDone && (
          <div className="flex items-center gap-2 pt-0.5">
            <span className="select-none text-[#6366F1]">$</span>
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-1.5 animate-pulse bg-[#6366F1]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
