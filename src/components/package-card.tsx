'use client';

import { motion } from 'framer-motion';

type PackageCardProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
  index?: number;
  onSelect?: () => void;
};

export function PackageCard({
  name,
  price,
  description,
  features,
  featured = false,
  index = 0,
  onSelect,
}: PackageCardProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.12,
      },
    },
  };

  return (
    <motion.article
      className={`group relative rounded-2xl p-8 transition-all duration-300 ${
        featured
          ? 'border-2 border-blue-700 bg-gradient-to-br from-blue-50 to-sky-100 shadow-lg hover:shadow-xl'
          : 'border border-blue-200 bg-blue-50/90 shadow-md hover:border-blue-300 hover:shadow-lg'
      }`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
    >
      {/* Badge for Featured */}
      {featured && (
        <motion.div
          className="absolute -top-3 right-6 inline-flex rounded-full bg-blue-700 px-3 py-1 text-xs font-semibold text-white"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
        >
          Most Popular
        </motion.div>
      )}

      {/* Header */}
      <div className="mb-6">
        <motion.p
          className="text-xs font-semibold uppercase tracking-widest text-blue-700"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {name} Package
        </motion.p>
        <motion.h3
          className="mt-3 text-3xl font-bold text-slate-900"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          {price}
          <span className="text-sm font-medium text-slate-600">/event</span>
        </motion.h3>
      </div>

      {/* Description */}
      <motion.p
        className="text-sm leading-6 text-slate-600"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {description}
      </motion.p>

      {/* Features List */}
      <motion.ul
        className="mt-8 space-y-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        {features.map((feature, i) => (
          <motion.li
            key={feature}
            className="flex items-start gap-3 text-sm text-slate-700"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
          >
            <span className="mt-1.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
              <span className="h-2 w-2 rounded-full bg-blue-700" />
            </span>
            {feature}
          </motion.li>
        ))}
      </motion.ul>

      {/* CTA Button */}
      <motion.button
        onClick={onSelect}
        className={`mt-8 w-full rounded-xl py-3 font-semibold transition-all ${
          featured
            ? 'bg-blue-700 text-white hover:bg-blue-800'
            : 'border-2 border-blue-700 text-blue-700 hover:bg-blue-50'
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Choose Plan
      </motion.button>
    </motion.article>
  );
}
