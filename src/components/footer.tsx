'use client';

import { motion } from 'framer-motion';

export function ModernFooter() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const footerSections = [
    {
      title: 'Company',
      links: ['About Us', 'Our Story', 'Careers', 'Press'],
    },
    {
      title: 'Support',
      links: ['Help Center', 'Contact Us', 'FAQ', 'Booking Guide'],
    },
    {
      title: 'Services',
      links: ['Venue Rentals', 'Decorations', 'Catering', 'Photography'],
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Disclaimer'],
    },
  ];

  const socialLinks = [
    { name: 'Instagram', url: '#', icon: 'IG' },
    { name: 'Facebook', url: '#', icon: 'FB' },
    { name: 'YouTube', url: '#', icon: 'YT' },
    { name: 'Twitter', url: '#', icon: 'X' },
  ];

  return (
    <footer className="border-t border-blue-300/70 bg-gradient-to-b from-blue-950/90 via-blue-900/80 to-blue-800/85 py-16 sm:py-20 backdrop-blur-xl">
      <div className="container-shell">
        <motion.div
          className="grid gap-12 sm:gap-8 lg:grid-cols-5 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand Section */}
          <motion.div className="lg:col-span-1" variants={itemVariants}>
            <h3 className="text-lg font-bold text-white">Royal Marriage Lawn</h3>
            <p className="mt-2 text-sm text-blue-100/80">
              Premium wedding venue providing unforgettable celebration experiences.
            </p>
            <div className="mt-4 flex gap-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200/40 bg-white/10 text-xs font-semibold text-blue-100 transition-colors hover:border-blue-300 hover:bg-white/20"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <motion.div key={section.title} variants={itemVariants}>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
                {section.title}
              </h4>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-sm text-blue-100/80 transition-colors hover:text-white"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Subscription */}
        <motion.div
          className="mt-12 rounded-2xl border border-blue-300/40 bg-gradient-to-r from-blue-900/90 to-blue-700/90 p-8 shadow-[0_20px_60px_rgba(29,78,216,0.2)] sm:p-12"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold text-white">Stay Updated</h3>
              <p className="mt-2 text-sm text-blue-100/80">
                Subscribe to get exclusive deals and wedding inspiration delivered to your inbox.
              </p>
            </div>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg border border-blue-200/40 bg-white/90 px-4 py-2.5 text-sm transition-all focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <motion.button
                type="submit"
                className="rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-800"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-blue-200/40 pt-8 sm:flex-row"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-sm text-blue-100/80">
            © 2024 Royal Marriage Lawn. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-600">
            <a href="#" className="transition-colors hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Sitemap
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
