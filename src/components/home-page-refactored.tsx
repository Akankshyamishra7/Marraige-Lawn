'use client';

import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ServiceCard } from './service-card';
import { PackageCard } from './package-card';
import { GalleryCard } from './gallery-card';
import { ModernFooter } from './footer';

type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  fallback?: string;
};

type Package = {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

type VenuePhoto = GalleryItem;

const venuePhotos: VenuePhoto[] = [
  // Wedding Images from Public Folder
  {
    src: '/images/featured-indian-wedding.jpg',
    fallback: '/images/w1.jpg',
    alt: 'Featured Indian wedding celebration',
    title: 'Featured Wedding'
  },
  {
    src: '/images/w1.jpg',
    fallback: '/images/w2.jpg',
    alt: 'Wedding photo collection w1',
    title: 'Wedding Gallery 1'
  },
  {
    src: '/images/w2.jpg',
    fallback: '/images/w3.jpg',
    alt: 'Wedding photo collection w2',
    title: 'Wedding Gallery 2'
  },
  {
    src: '/images/w3.jpg',
    fallback: '/images/w5.jpg',
    alt: 'Wedding photo collection w3',
    title: 'Wedding Gallery 3'
  },
  {
    src: '/images/w5.jpg',
    fallback: '/images/w6.jpg',
    alt: 'Wedding photo collection w5',
    title: 'Wedding Gallery 5'
  },
  {
    src: '/images/w6.jpg',
    fallback: '/images/w7.jpg',
    alt: 'Wedding photo collection w6',
    title: 'Wedding Gallery 6'
  },
  {
    src: '/images/w7.jpg',
    fallback: '/images/w8.jpg',
    alt: 'Wedding photo collection w7',
    title: 'Wedding Gallery 7'
  },
  {
    src: '/images/w7.avif',
    fallback: '/images/w8.jpg',
    alt: 'Wedding photo collection w7 avif',
    title: 'Wedding Gallery 7A'
  },
  {
    src: '/images/w8.jpg',
    fallback: '/images/w9.jpg',
    alt: 'Wedding photo collection w8',
    title: 'Wedding Gallery 8'
  },
  {
    src: '/images/w9.jpg',
    fallback: '/images/matt-benson-fotUgiCbngk-unsplash.jpg',
    alt: 'Wedding photo collection w9',
    title: 'Wedding Gallery 9'
  },
  {
    src: '/images/matt-benson-fotUgiCbngk-unsplash.jpg',
    fallback: '/images/featured-indian-wedding.jpg',
    alt: 'Professional wedding photo by Matt Benson',
    title: 'Professional Wedding Photo'
  },
  {
    src: '/images/Screen-Shot-2020-02-14-at-2.58.07-PM.webp',
    fallback: '/images/featured-indian-wedding.jpg',
    alt: 'Wedding celebration screenshot',
    title: 'Wedding Celebration Moment'
  },
  // Marriage Moments from Marraige Folder
  {
    src: '/marraige/m1.webp',
    fallback: '/marraige/m2.jpg',
    alt: 'Indian wedding celebration photo m1',
    title: 'Wedding Moment 1'
  },
  {
    src: '/marraige/m2.jpg',
    fallback: '/marraige/m3.jpg',
    alt: 'Indian wedding celebration photo m2',
    title: 'Wedding Moment 2'
  },
  {
    src: '/marraige/m3.jpg',
    fallback: '/marraige/m4.webp',
    alt: 'Indian wedding celebration photo m3',
    title: 'Wedding Moment 3'
  },
  {
    src: '/marraige/m4.webp',
    fallback: '/marraige/m5.jpg',
    alt: 'Indian wedding celebration photo m4',
    title: 'Wedding Moment 4'
  },
  {
    src: '/marraige/m5.jpg',
    fallback: '/marraige/m6.jpg',
    alt: 'Indian wedding celebration photo m5',
    title: 'Wedding Moment 5'
  },
  {
    src: '/marraige/m6.jpg',
    fallback: '/marraige/m7.jpg',
    alt: 'Indian wedding celebration photo m6',
    title: 'Wedding Moment 6'
  },
  {
    src: '/marraige/m7.jpg',
    fallback: '/marraige/m8.webp',
    alt: 'Indian wedding celebration photo m7',
    title: 'Wedding Moment 7'
  },
  {
    src: '/marraige/m8.webp',
    fallback: '/marraige/m9.jpg',
    alt: 'Indian wedding celebration photo m8',
    title: 'Wedding Moment 8'
  },
  {
    src: '/marraige/m9.jpg',
    fallback: '/marraige/m10.jpg',
    alt: 'Indian wedding celebration photo m9',
    title: 'Wedding Moment 9'
  },
  {
    src: '/marraige/m10.jpg',
    fallback: '/marraige/m1.webp',
    alt: 'Indian wedding celebration photo m10',
    title: 'Wedding Moment 10'
  }
];

const services = [
  {
    title: 'Mandap & Stage Design',
    description: 'Ornate mandap stages with crystalline chandeliers, elevated platforms, and premium backdrops.',
    image: venuePhotos[0].src,
    fallback: venuePhotos[0].fallback
  },
  {
    title: 'Venue Decoration',
    description: 'Complete marriage hall transformation with premium themes, custom entrance arches, and Instagram-worthy installations.',
    image: venuePhotos[1].src,
    fallback: venuePhotos[1].fallback
  },
  {
    title: 'Dramatic Lighting Design',
    description: 'Professional stage lighting systems, crystal uplighting effects, and LED ambiance throughout.',
    image: venuePhotos[2].src,
    fallback: venuePhotos[2].fallback
  },
  {
    title: 'Floral & Arch Installation',
    description: 'Premium flower arrangements, hanging installations, and ornate entrance arches.',
    image: venuePhotos[3].src,
    fallback: venuePhotos[3].fallback
  },
  {
    title: 'Reception Setup',
    description: 'Elegant reception hall design with sophisticated table arrangements and entertainment zone.',
    image: venuePhotos[4].src,
    fallback: venuePhotos[4].fallback
  },
  {
    title: 'Indian Wedding Hall',
    description: 'Authentic Indian wedding celebration venue with vibrant traditional decorations and ambiance.',
    image: venuePhotos[5].src,
    fallback: venuePhotos[5].fallback
  },
  {
    title: 'Indian Bride Styling',
    description: 'Complete bridal preparation area with makeup station and traditional attire arrangement.',
    image: venuePhotos[6].src,
    fallback: venuePhotos[6].fallback
  },
  {
    title: 'Traditional Ceremony Setup',
    description: 'Authentic Indian wedding ceremony arrangements with ritual areas and spiritual elements.',
    image: venuePhotos[7].src,
    fallback: venuePhotos[7].fallback
  },
  {
    title: 'Celebration & Reception',
    description: 'Complete couple celebration area with photography backdrop and festive atmosphere.',
    image: venuePhotos[8].src,
    fallback: venuePhotos[8].fallback
  }
];

const gallery: GalleryItem[] = venuePhotos;

const packages: Package[] = [
  {
    name: 'Basic',
    price: '₹1.5L',
    description: 'Marriage hall access with standard setup, basic stage decoration, and essential lighting.',
    features: ['Venue access', 'Basic mandap setup', 'Standard lighting', 'Support staff']
  },
  {
    name: 'Premium',
    price: '₹3.5L',
    description: 'Sophisticated marriage hall with elevated decor, theatrical lighting, and floral installations.',
    features: ['Premium mandap design', 'Entrance decoration', 'Dramatic lighting', 'Floral installations'],
    featured: true
  },
  {
    name: 'Royal',
    price: '₹6L+',
    description: 'Ultimate package with cinematic chandeliers, premium stage design, and dedicated planner.',
    features: ['Crystal chandelier setup', 'Full decor concept', 'Reception coordination', 'Dedicated planner']
  }
];

const testimonials: Testimonial[] = [
  {
    quote: 'The lawn looked magical at sunset. The team executed every detail with calm confidence and premium taste.',
    name: 'Aarav & Naina',
    role: 'Venue Host'
  },
  {
    quote: 'Our guests kept complimenting the décor, lighting, and food. It felt elegant without losing warmth.',
    name: 'Meera Sharma',
    role: 'Family Host'
  },
  {
    quote: 'From entry to stage, everything looked cinematic. The venue made planning feel effortless and polished.',
    name: 'Kabir S.',
    role: 'Event Planner'
  }
];

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = testimonials[activeTestimonial];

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
      transition: { duration: 0.6 },
    },
  };

  return (
    <main className="min-h-screen bg-blue-50">
      {/* Hero Section */}
      <section
        className="relative min-h-[100svh] overflow-hidden bg-center bg-cover bg-no-repeat pt-28 sm:pt-32"
        style={{ backgroundImage: "url('/images/bgimg.avif')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/65 via-slate-900/35 to-sky-950/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.24),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_32%)]" />

        <div className="container-shell relative z-10">
          <motion.div
            className="flex min-h-[calc(100svh-128px)] items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-3xl rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-2xl sm:p-10">
              <motion.div
                className="inline-flex rounded-full border border-blue-300/30 bg-white/10 px-4 py-2 backdrop-blur-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-100">
                  Premium Wedding Venue
                </span>
              </motion.div>

              <motion.h1
                className="mt-8 text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                Make Your Dream Wedding Come True
              </motion.h1>

              <motion.p
                className="mt-6 max-w-2xl text-lg leading-8 text-white/90 sm:text-xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Experience the finest marriage hall venue with ornate mandap stages, crystal chandeliers, theatrical lighting, and sophisticated décor for unforgettable Hindu wedding ceremonies.
              </motion.p>

              <motion.div
                className="mt-10 flex flex-col gap-4 sm:flex-row"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <motion.button
                  onClick={() => setBookingOpen(true)}
                  className="inline-flex rounded-xl bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-700/30 transition-all hover:bg-blue-800"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Now
                </motion.button>
                <motion.a
                  href="#gallery"
                  className="inline-flex rounded-xl border-2 border-blue-100 px-8 py-4 font-semibold text-blue-50 transition-all hover:bg-blue-950/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Venue
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-blue-200 bg-blue-50/80 py-12 sm:py-16">
        <div className="container-shell">
          <motion.div
            className="grid gap-8 sm:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { value: '48+', label: 'Successful Marriages' },
              { value: '300+', label: 'Guest Capacity' },
              { value: '99%', label: 'Client Satisfaction' },
            ].map((stat) => (
              <motion.div key={stat.label} className="text-center" variants={itemVariants}>
                <p className="text-3xl font-bold text-blue-700 sm:text-4xl">{stat.value}</p>
                <p className="mt-2 text-slate-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-28 bg-blue-50/40">
        <div className="container-shell">
          <motion.div
            className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="relative overflow-hidden rounded-3xl bg-blue-100/70"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-square overflow-hidden">
                <Image
                  src={venuePhotos[1].src}
                  alt="Venue"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex rounded-full bg-blue-100 px-4 py-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                  About the Venue
                </span>
              </div>
              <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
                Premium Marriage Hall with Cinematic Aesthetics
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Our luxury marriage lawn features ornate mandaps, theatrical lighting systems, premium décor, and dedicated spaces for ceremonies, receptions, and celebrations. Every element is designed for elegance and unforgettable moments.
              </p>
              <ul className="mt-8 space-y-3 text-slate-600">
                {['Expansive lawn area', 'Premium décor setup', 'Luxury hospitality'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-blue-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-28 bg-blue-50/30">
        <div className="container-shell">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Our Services
              </span>
            </div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              Premium Wedding Hall Services
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              From theatrical mandaps and crystal chandeliers to dramatic lighting and ornate entrances, we create breathtaking setups.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                {...service}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Wedding Gallery */}
      <section id="featured-gallery" className="py-20 sm:py-28 bg-blue-50/70">
        <div className="container-shell">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Featured Gallery
              </span>
            </div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              Beautiful Wedding Moments
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              A curated collage of the wedding images stored in the public/marraige folder, arranged to feel more premium and visually rich.
            </p>
          </motion.div>

          <motion.div
            className="grid auto-rows-[220px] gap-5 sm:grid-cols-2 lg:grid-cols-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {venuePhotos.map((item, index) => {
              const isLarge = index === 0;
              const isWide = index === 1 || index === 6;

              return (
                <motion.div
                  key={item.title}
                  className={`group relative overflow-hidden rounded-[1.6rem] border border-blue-200 bg-blue-50/85 shadow-lg ${
                    isLarge ? 'lg:col-span-2 lg:row-span-2' : isWide ? 'lg:col-span-2' : ''
                  }`}
                  variants={itemVariants}
                >
                  <div className={`relative h-full overflow-hidden ${isLarge ? 'aspect-[4/5] lg:aspect-auto' : 'aspect-[4/3] lg:aspect-auto'}`}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-100/90">Wedding Gallery</p>
                      <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 sm:py-28 bg-blue-50/55">
        <div className="container-shell">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Gallery
              </span>
            </div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              Wedding Hall Gallery
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Browse our collection of stunning venue photos showing mandaps, entrances, and premium setups.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {gallery.map((item, index) => (
              <GalleryCard
                key={item.title}
                {...item}
                index={index}
                onClick={() => setSelectedImage(item)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 sm:py-28 bg-blue-50/30">
        <div className="container-shell">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Pricing
              </span>
            </div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              Transparent Packages
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Choose the perfect package for your wedding celebration.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-8 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {packages.map((pkg, index) => (
              <PackageCard
                key={pkg.name}
                {...pkg}
                index={index}
                onSelect={() => {
                  setSelectedPackage(pkg.name);
                  setBookingOpen(true);
                }}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 sm:py-28 bg-blue-50/55">
        <div className="container-shell">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Testimonials
              </span>
            </div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              Loved by Our Clients
            </h2>
          </motion.div>

          <motion.div
            className="grid gap-8 lg:grid-cols-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="rounded-2xl border border-blue-200 bg-blue-50/85 p-8 sm:p-12"
              key={activeTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-lg leading-8 text-slate-700 sm:text-xl">
                "{currentTestimonial.quote}"
              </p>
              <div className="mt-8">
                <p className="font-semibold text-slate-900">{currentTestimonial.name}</p>
                <p className="text-sm text-slate-600">{currentTestimonial.role}</p>
              </div>
              <div className="mt-6 flex gap-2">
                {testimonials.map((_, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === activeTestimonial ? 'w-8 bg-blue-700' : 'w-2 bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            <motion.div
              className="grid gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { value: '200+', label: 'Guest Capacity' },
                { value: '24/7', label: 'Support Team' },
                { value: '5-star', label: 'Quality Feel' },
                { value: '100%', label: 'Customizable' },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  className="rounded-2xl bg-gradient-to-br from-blue-50 to-sky-100 p-6 border border-blue-200"
                  variants={itemVariants}
                >
                  <p className="text-2xl font-bold text-blue-700">{stat.value}</p>
                  <p className="mt-2 text-sm font-medium text-slate-600">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-28 bg-blue-50/30">
        <div className="container-shell">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Contact
              </span>
            </div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              Get in Touch
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Let's create your perfect wedding celebration.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-8 lg:grid-cols-2"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.form className="rounded-2xl border border-blue-200 bg-blue-50/85 p-8 sm:p-12" variants={itemVariants}>
              <div className="grid gap-6 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Your name"
                  className="rounded-xl border border-slate-200 px-4 py-3 transition-all focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="rounded-xl border border-slate-200 px-4 py-3 transition-all focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>
              <textarea
                rows={6}
                placeholder="Your message"
                className="mt-6 w-full rounded-xl border border-slate-200 px-4 py-3 transition-all focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <motion.button
                type="submit"
                className="mt-6 rounded-xl bg-blue-700 px-8 py-3 font-semibold text-white transition-all hover:bg-blue-800"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </motion.form>

            <motion.div className="space-y-6" variants={itemVariants}>
              <div className="rounded-2xl border border-blue-200 bg-blue-50/85 p-8 sm:p-12">
                <h3 className="text-xl font-bold text-slate-900">Royal Marriage Lawn</h3>
                <p className="mt-4 text-slate-600">
                  123 Celebration Road, Garden District, Your City
                </p>
                <p className="mt-4 space-y-2 text-sm text-slate-600">
                  <div>Phone: +91 98765 43210</div>
                  <div>Email: hello@royalmarriagelawn.com</div>
                  <div>Timings: 10:00 AM - 8:00 PM</div>
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-sky-100 border border-blue-200 p-8 sm:p-12">
                <h3 className="font-bold text-slate-900">Follow Us</h3>
                <div className="mt-4 flex gap-3">
                  {['Instagram', 'Facebook', 'YouTube', 'Twitter'].map((social) => (
                    <motion.a
                      key={social}
                      href="#"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-blue-200 text-xs font-semibold text-blue-700 transition-all hover:border-blue-400 hover:bg-blue-50"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {social.slice(0, 2)}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section id="map" className="py-20 sm:py-28 bg-blue-50/55">
        <div className="container-shell">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Map
              </span>
            </div>
            <h2 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              Find Our Venue
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Locate Royal Marriage Lawn quickly and plan your visit with ease.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="rounded-2xl border border-blue-200 bg-blue-50/85 p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900">Royal Marriage Lawn</h3>
              <p className="mt-4 text-slate-600">
                123 Celebration Road, Garden District, Your City
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <p>Phone: +91 98765 43210</p>
                <p>Email: hello@royalmarriagelawn.com</p>
                <p>Timings: 10:00 AM - 8:00 PM</p>
              </div>
              <a
                href="https://www.google.com/maps?q=Royal+Marriage+Lawn+123+Celebration+Road+Garden+District+Your+City&output=embed"
                target="_blank"
                rel="noreferrer"
                className="premium-button mt-8"
              >
                Open in Maps
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-blue-200 bg-blue-50/85 p-3 shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
                <iframe
                  title="Royal Marriage Lawn location map"
                  src="https://www.google.com/maps?q=Royal+Marriage+Lawn+123+Celebration+Road+Garden+District+Your+City&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <ModernFooter />

      {/* Gallery Modal */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-blue-50 shadow-2xl"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-blue-50/90 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm"
            >
              Close
            </button>
            <div className="relative aspect-video overflow-hidden bg-slate-100">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                {selectedImage.title}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">{selectedImage.title}</h3>
              <p className="mt-4 text-slate-600">
                Experience the premium marriage hall ambiance with ornate staging, dramatic lighting, and sophisticated décor.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Booking Modal */}
      {bookingOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setBookingOpen(false)}
        >
          <motion.div
            className="relative w-full max-w-2xl rounded-2xl bg-blue-50 shadow-2xl p-8 sm:p-12"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setBookingOpen(false)}
              className="absolute right-4 top-4 text-slate-600 hover:text-slate-900"
            >
              ✕
            </button>

            <h2 className="text-3xl font-bold text-slate-900">Choose Your Package</h2>
            <p className="mt-2 text-slate-600">
              Select a package and we'll help you create the perfect celebration.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {packages.map((pkg) => (
                <motion.button
                  key={pkg.name}
                  onClick={() => {
                    setSelectedPackage(pkg.name);
                    setBookingOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`rounded-xl p-4 text-left transition-all ${
                    pkg.featured
                      ? 'border-2 border-blue-700 bg-blue-50'
                      : 'border border-slate-200 bg-white hover:border-blue-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <p className="text-sm font-semibold text-blue-700 uppercase">{pkg.name}</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{pkg.price}</p>
                  <p className="mt-2 text-xs text-slate-600">{pkg.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </main>
  );
}
