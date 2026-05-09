'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

type ServiceCardProps = {
  title: string;
  description: string;
  image: string;
  fallback?: string;
  index?: number;
};

export function ServiceCard({ title, description, image, fallback, index = 0 }: ServiceCardProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
      },
    },
  };

  return (
    <motion.article
      className="group overflow-hidden rounded-2xl border border-blue-200 bg-blue-50/85 shadow-md transition-all hover:border-blue-300 hover:shadow-lg"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-blue-100/70">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/45 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <motion.h3
          className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-700"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {title}
        </motion.h3>
        <motion.p
          className="mt-3 text-sm leading-6 text-slate-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {description}
        </motion.p>

        {/* Action Button */}
        <motion.button
          className="mt-6 inline-flex items-center text-sm font-semibold text-blue-700 transition-all hover:gap-2"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
        >
          Learn More
          <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
        </motion.button>
      </div>
    </motion.article>
  );
}
