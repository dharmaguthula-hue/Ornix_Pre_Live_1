import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const AboutOrnix = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [26, -18]);
  const textY = useTransform(scrollYProgress, [0, 0.6], [56, 0]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section id="about" ref={containerRef} className="relative overflow-hidden border-y border-white/10 bg-black py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.18fr_0.82fr] lg:gap-20 lg:px-16">
        <div className="relative order-2 -mx-6 lg:order-1 lg:mx-0">
          <motion.div
            style={{
              y: imageY,
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 9%, #000 86%, transparent 100%)',
              maskImage: 'linear-gradient(90deg, transparent 0%, #000 9%, #000 86%, transparent 100%)',
            }}
            className="relative aspect-[16/9] w-full overflow-hidden"
          >
            <img
              src="/assets/ornix-about-wordmark.png"
              alt="ORNIX original by design"
              loading="lazy"
              className="h-full w-full object-cover opacity-95 mix-blend-screen"
            />
          </motion.div>
        </div>

        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="order-1 lg:order-2"
        >
          <span className="mb-4 block text-[12px] font-medium uppercase tracking-[0.3em] text-gray-300">
            ABOUT ORNIX
          </span>

          <h2 className="mb-8 text-4xl font-bold leading-none tracking-tighter text-white md:text-5xl">
            ENGINEERED TO STAND APART.
          </h2>

          <p className="mb-6 max-w-lg text-sm leading-relaxed text-gray-400 md:text-base">
            ORNIX is a future-tech design brand creating engineered statement objects inspired by technology, mythology, and cinematic imagination.
          </p>

          <p className="mb-10 max-w-lg text-sm leading-relaxed text-gray-400 md:text-base">
            Every creation is crafted to be original, powerful, and unforgettable.
          </p>

          <div className="max-w-lg text-sm font-medium md:text-base">
            <span className="block text-gray-200">Because if it doesn't stand out,</span>
            <span className="block text-gray-500">it doesn't leave ORNIX.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutOrnix;
