import type { ReactNode } from "react";

/**
 * En-tête de section — même structure partout : un repère technique en
 * monospace, un titre horizontal extra-large, une règle fine.
 */
export function SectionHeading({
  index,
  title,
  aside,
}: {
  index: string;
  title: string;
  aside?: ReactNode;
}) {
  return (
    <div
      data-reveal
      className="flex flex-col gap-6 border-t border-line pt-6 lg:flex-row lg:items-start lg:justify-between lg:gap-16"
    >
      <h2 className="type-section text-section text-ink">
        <span aria-hidden="true" className="mr-5 inline-flex items-center gap-2 align-top">
          <span className="inline-block size-2 bg-mint" />
          <span className="text-[0.3em] font-mono tracking-[0.2em] text-graphite">{index}</span>
        </span>
        {title}
      </h2>
      {aside ? <div className="max-w-[42ch] text-lede text-graphite lg:pt-3">{aside}</div> : null}
    </div>
  );
}
