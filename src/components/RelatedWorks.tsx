'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Work } from '@/lib/storage';
import { EASE_OUT_EXPO } from '@/lib/motion';

type Props = {
  works: Work[];
};

export default function RelatedWorks({ works }: Props) {
  if (works.length === 0) return null;

  return (
    <div>
      {/* Desktop: snap-scroll carousel */}
      <div
        className="hidden md:flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory"
        style={{ scrollPadding: '0 4rem' }}
      >
        {works.map((w, i) => (
          <motion.article
            key={w.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: EASE_OUT_EXPO }}
            className="snap-start shrink-0 w-[min(42vw,520px)]"
          >
            <RelatedCard w={w} />
          </motion.article>
        ))}
      </div>

      {/* Mobile: stacked */}
      <div className="md:hidden flex flex-col gap-10">
        {works.map((w) => (
          <RelatedCard key={w.id} w={w} />
        ))}
      </div>
    </div>
  );
}

function RelatedCard({ w }: { w: Work }) {
  return (
    <Link href={`/works/${w.slug}`} className="group block">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-lg"
        style={{ background: 'var(--bg-sunken)' }}
      >
        {w.coverUrl ? (
          <Image
            src={w.coverUrl}
            alt={w.title}
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.02]"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center type-micro"
            style={{ color: 'var(--fg-subtle)' }}
          >
            NO COVER
          </div>
        )}
      </div>
      <div className="mt-4 grid grid-cols-12 gap-4 items-baseline">
        <span
          className="col-span-8 type-micro"
          style={{ color: 'var(--fg-subtle)' }}
        >
          {(w.category || '—').toUpperCase()}
        </span>
        <span
          className="col-span-4 type-micro tabular text-right"
          style={{ color: 'var(--fg-subtle)' }}
        >
          {new Date(w.createdAt).getFullYear()}
        </span>
        <h3 className="col-span-12 type-h3 mt-1">{w.title}</h3>
      </div>
    </Link>
  );
}
