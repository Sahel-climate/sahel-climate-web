import {
  CloudSun,
  Droplets,
  HeartHandshake,
  Stethoscope,
  Wheat,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { FieldItem } from "./field.types";
import { fieldPhotos } from "./field.data";

const ICONS: Record<string, LucideIcon> = {
  food: Wheat,
  children: HeartHandshake,
  health: Stethoscope,
  wash: Droplets,
  climate: CloudSun,
};

interface FieldCardProps {
  item: FieldItem;
  index: number;
  total: number;
  language: string;
  photoSoon: string;
}

export default function FieldCard({
  item,
  index,
  total,
  language,
  photoSoon,
}: FieldCardProps) {
  const Icon = ICONS[item.id.split("-")[0]] ?? CloudSun;

  const photo = fieldPhotos[item.id];

  return (
    <article
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} / ${total}`}
      className="relative aspect-[4/5] w-[86%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-forest-900 text-paper sm:aspect-[5/4] sm:w-[58%] lg:w-[44%]"
    >
      {/* Project photograph */}
      {photo ? (
        <>
          <img
            src={photo}
            alt={item.programme}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/45 to-transparent"
          />
        </>
      ) : (
        /* Placeholder when no photograph is available */
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-forest-800 to-forest-900"
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-leaf-500/20" />

          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-leaf-500/15" />

          <Icon
            size={120}
            strokeWidth={1.2}
            className="absolute right-8 top-[26%] text-leaf-500/30"
          />

          <span className="absolute right-5 top-5 rounded-full border border-paper/25 px-2.5 py-0.5 font-display text-xs font-semibold text-paper/70">
            {photoSoon}
          </span>
        </div>
      )}

      {/* Project information */}
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
        <p className="font-display text-sm font-semibold text-millet-500">
          {item.programme}, {item.year}
        </p>

        <p className="mt-1 font-display text-4xl font-extrabold leading-none tracking-tight">
          {item.figure.toLocaleString(language)}{" "}
          <span className="text-lg font-bold tracking-normal text-paper/85">
            {item.unit}
          </span>
        </p>

        <p className="mt-3 max-w-[44ch] text-[0.98rem] leading-snug text-paper/85">
          {item.text}
        </p>
      </div>
    </article>
  );
}
