'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';

const galleryImages = [
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&q=75',
  'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1000&q=75',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=75',
  'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1000&q=75',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1000&q=75',
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1000&q=75',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&q=75',
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1000&q=75',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=75',
  'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1000&q=75',
];

export default function GallerySection() {
  return (
    <section className="surface-elevated section-y relative overflow-hidden">
      <div className="container-px">
        <SectionHeading
          eyebrow="Gallery"
          title="Campus & Classroom Gallery"
          description="A quick preview of training sessions, student activities, and project work."
          className="mb-14"
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-2)]"
            >
              <Image
                src={image}
                alt={`Training and campus activity ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
