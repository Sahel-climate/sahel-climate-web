import { useTranslation } from "react-i18next";

import FieldCard from "./FieldCard";
import FieldControls from "./FieldControls";

import { useFieldCarousel } from "./useFieldCarousel";
import type { FieldContent } from "./field.types";

export default function Field() {
  const { t, i18n } = useTranslation();

  const f = t("field", {
    returnObjects: true,
  }) as FieldContent;

  const language = i18n.resolvedLanguage || "en";
  const isRTL = i18n.dir(language) === "rtl";

  const items = Array.isArray(f?.items) ? f.items : [];
  const total = items.length;

  const {
    rootRef,
    trackRef,
    active,
    playing,
    reduced,
    hold,
    manual,
    togglePlay,
    setPlaying,
    setHovered,
    setFocused,
  } = useFieldCarousel(total, isRTL);

  if (!total) return null;

  return (
    <section
      id="field"
      dir={isRTL ? "rtl" : "ltr"}
      className="bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <h2 className="max-w-[16ch] font-display text-4xl font-extrabold tracking-tight text-forest-900 sm:text-5xl">
          {f.title}
        </h2>

        <p className="mt-5 max-w-[56ch] text-lg text-ink/85">{f.intro}</p>

        {/* Carousel */}
        <div
          ref={rootRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={f.region}
          className="mt-10"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setFocused(false);
            }
          }}
        >
          {/* Carousel track */}
          <div
            ref={trackRef}
            tabIndex={0}
            aria-live={playing && !hold && !reduced ? "off" : "polite"}
            onPointerDown={() => setPlaying(false)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                manual(active + (isRTL ? -1 : 1));
              }

              if (event.key === "ArrowLeft") {
                event.preventDefault();
                manual(active + (isRTL ? 1 : -1));
              }
            }}
            className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, index) => (
              <FieldCard
                key={item.id}
                item={item}
                index={index}
                total={total}
                language={language}
                photoSoon={f.photoSoon}
              />
            ))}

            {/* Final card alignment */}
            <div
              aria-hidden="true"
              className="w-[calc(14%-1.25rem)] shrink-0 sm:w-[calc(42%-1.25rem)] lg:w-[calc(56%-1.25rem)]"
            />
          </div>

          {/* Carousel controls */}
          <FieldControls
            content={f}
            active={active}
            playing={playing}
            reduced={reduced}
            isRTL={isRTL}
            onNavigate={manual}
            onTogglePlay={togglePlay}
          />
        </div>
      </div>
    </section>
  );
}
