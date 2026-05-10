import React from 'react';
import { Box, CircleDot, Gem, Home, Layers3, Sparkles, Wrench } from 'lucide-react';

const items = [
  { num: '00', label: 'Home', href: '#top', Icon: Home },
  { num: '', label: 'About ORNIX', href: '#about', Icon: CircleDot },
  { num: '01', label: 'Divine Icons', href: '#divine', Icon: Sparkles },
  { num: '02', label: 'Cyber Relics', href: '#cyber', Icon: Gem },
  { num: '03', label: 'Living Spaces', href: '#living', Icon: Layers3 },
  { num: '04', label: 'Forge Studio', href: '#forge', Icon: Wrench },
  { num: '05', label: 'Limited Masterpieces', href: '#masterpieces', Icon: Box },
];

const ScrollRail = () => {
  return (
    <aside className="fixed left-0 top-0 z-[60] hidden h-dvh w-20 border-r border-white/10 bg-black/80 backdrop-blur-xl xl:flex xl:flex-col xl:items-center">
      <a href="#top" className="flex h-24 w-full items-center justify-center border-b border-white/10">
        <img
          src="/assets/ornix-x-electric-blue.jpeg"
          alt="ORNIX X"
          className="h-10 w-10 object-cover mix-blend-screen"
        />
      </a>

      <nav className="flex flex-1 flex-col items-center justify-center gap-2 py-4">
        {items.map(({ num, label, href, Icon }) => (
          <a
            key={`${num}-${label}`}
            href={href}
            className="group relative flex w-full flex-col items-center gap-2 px-2 py-3 text-center"
            aria-label={label}
          >
            <span className="absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 bg-ornix-blue transition-all duration-300 group-hover:h-10" />
            {num ? (
              <span className="text-[10px] font-semibold leading-none tracking-[0.18em] text-ornix-blue">{num}</span>
            ) : (
              <Icon size={13} className="text-ornix-blue" />
            )}
            <span className="max-w-14 text-[8px] font-semibold uppercase leading-tight tracking-[0.14em] text-gray-500 transition-colors duration-300 group-hover:text-white">
              {label}
            </span>
          </a>
        ))}
      </nav>

      <div className="flex h-24 w-full items-center justify-center border-t border-white/10">
        <span className="[writing-mode:vertical-rl] text-[8px] uppercase tracking-[0.35em] text-gray-600">
          Original
        </span>
      </div>
    </aside>
  );
};

export default ScrollRail;
