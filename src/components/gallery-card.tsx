'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

type GalleryCardProps = {
  src: string;
  alt: string;
  title: string;
  fallback?: string;
  index?: number;
  onClick?: () => void;
};

export function GalleryCard({
  src,
  alt,
  title,
  fallback,
  index = 0,
  onClick,
}: GalleryCardProps) {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
      },
    },
  };

  return (
    <motion.button
      onClick={onClick}
      className="group relative w-full overflow-hidden rounded-2xl text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-blue-100/70">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-blue-950/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <motion.p
            className="text-xs font-semibold uppercase tracking-widest text-blue-100"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Wedding Venue
          </motion.p>
          <motion.h3
            className="mt-2 text-xl font-semibold"
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            {title}
          </motion.h3>
        </div>
      </div>
    </motion.button>
  );
}
