import { DESIGNER_PROFILE } from '../data/portfolio';

export function MarqueeStrip() {
  const items = [...DESIGNER_PROFILE.marqueeItems, ...DESIGNER_PROFILE.marqueeItems];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#0B0E16] py-3.5">
      <div className="animate-cyber-marquee flex items-center gap-8">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-sm font-bold tracking-[0.22em] text-[#F2F4F8]/90 sm:text-base">
              {item}
            </span>
            <span className="font-mono-hud text-xs text-[#D9FF00]">✦ //</span>
          </div>
        ))}
      </div>
    </div>
  );
}
