import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

import type { FieldContent } from "./field.types";

interface FieldControlsProps {
  content: FieldContent;
  active: number;
  playing: boolean;
  reduced: boolean;
  isRTL: boolean;
  onNavigate: (index: number) => void;
  onTogglePlay: () => void;
}

const buttonClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/30 text-forest-900 transition-colors hover:bg-forest-900 hover:text-paper disabled:pointer-events-none disabled:opacity-35";

export default function FieldControls({
  content,
  active,
  playing,
  reduced,
  isRTL,
  onNavigate,
  onTogglePlay,
}: FieldControlsProps) {
  const total = content.items.length;

  const PrevIcon = isRTL ? ArrowRight : ArrowLeft;
  const NextIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
      {/* Play / Pause */}
      <button
        type="button"
        disabled={reduced || total < 2}
        onClick={onTogglePlay}
        aria-label={playing && !reduced ? content.pause : content.play}
        className={buttonClass}
      >
        {playing && !reduced ? (
          <Pause size={18} aria-hidden="true" />
        ) : (
          <Play size={18} aria-hidden="true" />
        )}
      </button>

      {/* Pagination dots */}
      <ol className="flex items-center gap-2" aria-label={content.region}>
        {content.items.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onNavigate(index)}
              aria-label={`${content.goTo} ${index + 1}: ${item.programme}`}
              aria-current={index === active ? "true" : undefined}
              className="flex h-6 items-center"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  index === active
                    ? "w-7 bg-forest-900"
                    : "w-2 bg-forest-900/25 hover:bg-forest-900/50"
                }`}
              />
            </button>
          </li>
        ))}
      </ol>

      {/* Project counter */}
      <p
        className="hidden font-display text-sm font-semibold tabular-nums text-forest-900/70 sm:block"
        aria-hidden="true"
      >
        {active + 1} / {total}
      </p>

      {/* Navigation arrows */}
      <div className="ms-auto flex gap-2">
        <button
          type="button"
          onClick={() => onNavigate(active - 1)}
          disabled={active === 0}
          aria-label={content.prev}
          className={buttonClass}
        >
          <PrevIcon size={20} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate(active + 1)}
          disabled={active >= total - 1}
          aria-label={content.next}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 text-paper transition-colors hover:bg-forest-800 disabled:pointer-events-none disabled:opacity-35"
        >
          <NextIcon size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
