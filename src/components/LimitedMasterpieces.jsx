import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getDivineLegacy, getSignatureSeries } from '../data/products';

const badgeColors = {
  SIGNATURE: 'border-[#c99b55]/40 text-[#d7b06b] bg-[#c99b55]/10',
  CYBER: 'border-[#a577ff]/40 text-[#b995ff] bg-[#a577ff]/10',
  DIVINE: 'border-[#d7b06b]/40 text-[#d7b06b] bg-[#d7b06b]/10',
  LEGACY: 'border-white/20 text-gray-200 bg-white/5',
  BESTSELLER: 'border-[#8adf9b]/40 text-[#9ee6ad] bg-[#8adf9b]/10',
  COLLECTOR: 'border-white/20 text-gray-300 bg-white/5',
  LUXURY: 'border-[#d7b06b]/40 text-[#d7b06b] bg-[#d7b06b]/10',
  'ULTRA LIMITED': 'border-red-400/40 text-red-300 bg-red-400/10',
  NEW: 'border-white/20 text-gray-200 bg-white/5',
  CUSTOM: 'border-white/20 text-gray-200 bg-white/5',
  COMMISSION: 'border-white/20 text-gray-200 bg-white/5',
};

const ProductCard = ({ product, index }) => {
  const { addItem, openCart } = useCart();

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();
    addItem(product);
    openCart();
  };

  return (
    <motion.article
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.35 }}
      className="group w-[230px] flex-none sm:w-[250px] lg:w-[270px]"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#050505]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
            onError={(event) => { event.currentTarget.style.display = 'none'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

          {product.badge && (
            <span className={`absolute left-3 top-3 border px-2 py-1 text-[8px] font-bold uppercase tracking-[0.18em] ${badgeColors[product.badge] || 'border-white/10 bg-white/5 text-gray-400'}`}>
              {product.badge}
            </span>
          )}

          <button
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/10 bg-black/50 text-gray-400 transition-colors hover:border-white/30 hover:text-white"
            aria-label="Add to wishlist"
            onClick={(event) => event.preventDefault()}
          >
            <Heart size={13} />
          </button>

          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-black/70 text-gray-200 opacity-0 transition-all duration-300 hover:bg-white hover:text-black group-hover:opacity-100"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag size={13} />
          </button>
        </div>

        <div className="border-x border-b border-white/10 bg-black px-3 py-3">
          <h3 className="truncate text-[12px] font-bold uppercase tracking-[0.08em] text-gray-100 transition-colors group-hover:text-white">
            {product.name}
          </h3>
          <p className="mt-1 truncate text-[9px] uppercase tracking-[0.16em] text-gray-500">{product.tagline}</p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[12px] font-bold text-white">INR {product.price.toLocaleString('en-IN')}</span>
            <span className="text-[8px] uppercase tracking-[0.12em] text-gray-600">{product.edition}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

const ProductSection = ({ num, title, subtitle, products, href }) => {
  const ref = useRef(null);
  const rowRef = useRef(null);

  const scrollRow = (direction) => {
    rowRef.current?.scrollBy({
      left: direction * 620,
      behavior: 'smooth',
    });
  };

  return (
    <div ref={ref} className="grid gap-8 border-b border-white/10 py-12 lg:grid-cols-[260px_1fr] lg:gap-10 lg:px-10">
      <div className="px-6 lg:px-0">
        <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.32em] text-gray-500">{num}</span>
        <h3 className="mb-5 text-3xl font-bold uppercase leading-none tracking-[0.08em] text-gray-100 md:text-5xl">
          {title}
        </h3>
        <p className="mb-8 max-w-[220px] text-sm leading-6 text-gray-400">{subtitle}</p>
        <Link to={href} className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-gray-300 hover:text-white">
          View All
          <ArrowRight size={13} />
        </Link>
      </div>

      <div className="group/row relative min-w-0">
        <div ref={rowRef} className="flex gap-4 overflow-x-auto px-6 pb-5 scrollbar-hide lg:px-0">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollRow(-1)}
          className="absolute left-7 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/70 text-gray-300 opacity-0 backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:text-white group-hover/row:opacity-100 group-focus-within/row:opacity-100 lg:flex"
          aria-label={`Scroll ${title} left`}
        >
          <ArrowLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => scrollRow(1)}
          className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/70 text-gray-300 opacity-0 backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:text-white group-hover/row:opacity-100 group-focus-within/row:opacity-100 lg:flex"
          aria-label={`Scroll ${title} right`}
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

const LimitedMasterpieces = () => {
  const signatureSeries = getSignatureSeries();
  const divineLegacy = getDivineLegacy();

  return (
    <section id="masterpieces" className="relative overflow-hidden border-y border-white/10 bg-black">
      <div className="mx-auto max-w-[1480px]">
        <ProductSection
          num="SIGNATURE SERIES"
          title="SIGNATURE SERIES"
          subtitle="Exclusive creations released in limited numbers."
          products={signatureSeries}
          href="/collections/divine-icons"
        />

        <ProductSection
          num="DIVINE LEGACY"
          title="MYTHIC ICONS"
          subtitle="Mythological icons reimagined with futuristic detail."
          products={divineLegacy}
          href="/collections/divine-icons"
        />
      </div>
    </section>
  );
};

export default LimitedMasterpieces;
