'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/lib/motion';

type Img = { url: string; alt?: string };

type Props = {
  images: Img[];
  title: string;
};

/**
 * Full-bleed image stack. Each image occupies its own viewport block,
 * with micro metadata in the footer of the block.
 */
export default function CaseStudyGallery({ images, title }: Props) {
  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {images.map((img, i) => (
        <motion.figure
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          className="relative"
        >
          <div
            className="relative w-full"
            style={{
              aspectRatio: '16/10',
              background: 'var(--bg-sunken)',
            }}
          >
            <Image
              src={img.url}
              alt={img.alt || `${title} — изображение ${i + 1}`}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="container-x mt-5 grid grid-cols-12 gap-4 items-baseline">
            <span
              className="col-span-6 md:col-span-2 type-micro tabular"
              style={{ color: 'var(--fg-subtle)' }}
            >
              IMG {String(i + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            {img.alt && (
              <span
                className="col-span-12 md:col-span-10 type-micro md:text-right"
                style={{ color: 'var(--fg-subtle)' }}
              >
                {img.alt}
              </span>
            )}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
