import { GoldStar, HollyAccent, RibbonBow } from './Ornaments';

export interface TitleSegment {
  text: string;
  tone: 'green' | 'red' | 'gold';
}

interface ChristmasTitleProps {
  as?: 'h1' | 'h2' | 'h3';
  segments: TitleSegment[];
  surface?: 'plaque' | 'dark';
  size?: 'hero' | 'section' | 'compact';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ChristmasTitleProps['size']>, string> = {
  hero: 'text-[1.875rem] leading-[1.08] sm:text-[2.75rem] lg:text-[3.35rem]',
  section: 'text-[1.75rem] leading-[1.1] sm:text-[2.45rem] lg:text-[2.85rem]',
  compact: 'text-[1.5rem] leading-[1.12] sm:text-[1.95rem]',
};

const TONE_CLASS: Record<TitleSegment['tone'], string> = {
  green: 'christmas-word-green',
  red: 'christmas-word-red',
  gold: 'christmas-word-gold',
};

export function ChristmasTitle({
  as: Tag = 'h2',
  segments,
  surface = 'plaque',
  size = 'section',
  className = '',
}: ChristmasTitleProps) {
  const headingContent = (
    <Tag
      className={[
        'christmas-title-font tracking-[-0.015em]',
        SIZE_CLASSES[size],
        surface === 'plaque' ? 'text-center' : '',
        className,
      ].join(' ')}
    >
      {segments.map((seg, idx) => (
        <span key={`${seg.text}-${idx}`}>
          {idx > 0 && ' '}
          <span className={['christmas-word', TONE_CLASS[seg.tone]].join(' ')}>
            {seg.text}
          </span>
        </span>
      ))}
    </Tag>
  );

  if (surface === 'dark') {
    return headingContent;
  }

  return (
    <div className="relative mx-auto inline-block max-w-full pt-4">
      <RibbonBow className="pointer-events-none absolute -top-0.5 left-1/2 z-20 h-8 w-12 -translate-x-1/2 drop-shadow-[0_3px_4px_rgba(0,0,0,0.45)] sm:h-9 sm:w-14" />
      <div className="christmas-plaque relative rounded-[26px] px-4 py-3.5 sm:rounded-[34px] sm:px-8 sm:py-4">
        <div className="christmas-plaque-dashed rounded-[20px] px-3 py-2 sm:rounded-[26px] sm:px-5 sm:py-2.5">
          {headingContent}
        </div>
        <GoldStar className="pointer-events-none absolute -top-2 right-5 h-5 w-5 animate-twinkle sm:right-8 sm:h-6 sm:w-6" />
        <HollyAccent className="pointer-events-none absolute -right-2 -bottom-2 h-7 w-7 sm:h-8 sm:w-8" />
        <GoldStar className="pointer-events-none absolute -bottom-2 left-4 h-4 w-4 animate-twinkle sm:left-7" />
      </div>
    </div>
  );
}
