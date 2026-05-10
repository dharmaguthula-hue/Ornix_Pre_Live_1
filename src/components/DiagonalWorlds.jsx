import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Gem, Layers3, Sparkles, Wrench } from 'lucide-react';

const worlds = [
  {
    id: 'divine',
    num: '01',
    title: 'DIVINE ICONS',
    description: 'Spiritual artifacts and cinematic mythological creations that carry divine energy and timeless stories.',
    image: '/assets/WhatsApp Image 2026-05-07 at 11.50.59 PM.jpeg',
    accentColor: '#c99b55',
    href: '/collections/divine-icons',
    Icon: Sparkles,
  },
  {
    id: 'cyber',
    num: '02',
    title: 'CYBER RELICS',
    description: 'Futuristic jewelry, cyberpunk accessories, and engineered fashion objects built to stand out.',
    image: '/assets/cyber_shiva_mask.png',
    accentColor: '#a577ff',
    href: '/collections/cyber-relics',
    Icon: Gem,
    reverse: true,
  },
  {
    id: 'living',
    num: '03',
    title: 'LIVING SPACES',
    description: 'Interior statement pieces, moon decor, and luxury ambient objects that elevate your space.',
    image: '/assets/moon_lamp_luxury.png',
    accentColor: '#b5d78d',
    href: '/collections/living-spaces',
    Icon: Layers3,
  },
  {
    id: 'forge',
    num: '04',
    title: 'FORGE STUDIO',
    description: 'Your vision, engineered into a custom future-crafted creation designed to be remembered.',
    image: '/assets/WhatsApp Image 2026-05-07 at 11.50.58 PM (1).jpeg',
    accentColor: '#BFC7D5',
    href: '/collections/forge-studio',
    Icon: Wrench,
    reverse: true,
  },
];

const WorldBand = ({ world }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-9%', '9%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.07, 1, 1.07]);
  const copyY = useTransform(scrollYProgress, [0, 0.5, 1], [36, 0, -22]);
  const Icon = world.Icon;

  return (
    <article
      ref={ref}
      id={world.id}
      className="group relative overflow-hidden border-b border-white/10 bg-black"
    >
      <div className={`grid min-h-[420px] grid-cols-1 lg:grid-cols-2 ${world.reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="relative min-h-[300px] overflow-hidden">
          <motion.img
            src={world.image}
            alt={world.title}
            loading="lazy"
            style={{ y: imageY, scale: imageScale }}
            className="absolute -inset-y-8 left-0 h-[calc(100%+64px)] w-full object-cover opacity-70 saturate-[0.92] transition-opacity duration-700 group-hover:opacity-90"
            onError={(event) => { event.currentTarget.style.display = 'none'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            style={{ boxShadow: `inset 0 0 110px ${world.accentColor}26` }}
          />
        </div>

        <div className="relative flex min-h-[360px] items-center px-6 py-14 md:px-12 lg:px-20">
          <motion.div style={{ y: copyY }} className="max-w-md">
            <div className="mb-5 flex items-center gap-4">
              <Icon size={28} style={{ color: world.accentColor }} />
              <span className="text-sm font-semibold tracking-[0.28em] text-gray-400">{world.num}</span>
            </div>

            <h2
              className="mb-7 bg-gradient-to-r from-white via-gray-300 to-gray-600 bg-clip-text text-4xl font-bold uppercase leading-none tracking-[0.08em] text-transparent md:text-6xl"
              style={{
                textShadow: `0 0 28px ${world.accentColor}33`,
              }}
            >
              {world.title}
            </h2>

            <p className="mb-9 text-sm leading-7 text-gray-300 md:text-base">
              {world.description}
            </p>

            <Link
              to={world.href}
              className="inline-flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.28em] text-white/80 transition-colors hover:text-white"
            >
              Explore Collection
              <ArrowRight size={14} style={{ color: world.accentColor }} />
            </Link>
          </motion.div>
        </div>
      </div>
    </article>
  );
};

const DiagonalWorlds = () => {
  return (
    <section className="relative border-t border-white/10 bg-black">
      {worlds.map((world) => (
        <WorldBand key={world.id} world={world} />
      ))}
    </section>
  );
};

export default DiagonalWorlds;
