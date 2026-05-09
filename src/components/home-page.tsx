'use client';

import Image from 'next/image';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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

function SmartImage({ src, fallback, alt, className, fill, sizes, priority }: { src: string; fallback?: string; alt: string; className?: string; fill?: boolean; sizes?: string; priority?: boolean; }) {
  const [current, setCurrent] = useState(src);

  useEffect(() => setCurrent(src), [src]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <Image
      src={current}
      alt={alt}
      className={className}
      {...(fill ? { fill: true } : {})}
      sizes={sizes}
      priority={priority}
      onError={() => {
        if (fallback && current !== fallback) setCurrent(fallback);
      }}
    />
  );
}

const venuePhotos: VenuePhoto[] = [
  {
    src: '/images/matt-benson-fotUgiCbngk-unsplash.jpg',
    fallback: '/images/w1.jpg',
    alt: 'Indian wedding celebration with warm festive lighting and elegant décor',
    title: 'Wedding Celebration'
  },
  {
    src: '/images/Screen-Shot-2020-02-14-at-2.58.07-PM.webp',
    fallback: '/images/w2.jpg',
    alt: 'Wedding venue presentation with traditional décor and photo backdrop',
    title: 'Venue Preview'
  },
  {
    src: '/images/w1.jpg',
    fallback: '/images/w2.jpg',
    alt: 'Decorated Indian wedding hall with premium seating and event styling',
    title: 'Hall Styling'
  },
  {
    src: '/images/w2.jpg',
    fallback: '/images/w3.jpg',
    alt: 'Indian wedding décor with vibrant colors and ceremonial arrangement',
    title: 'Ceremony Décor'
  },
  {
    src: '/images/w3.jpg',
    fallback: '/images/w5.jpg',
    alt: 'Couple celebration scene from an Indian wedding ceremony',
    title: 'Couple Moment'
  },
  {
    src: '/images/w5.jpg',
    fallback: '/images/w6.jpg',
    alt: 'Decorative Indian wedding setup with floral installations',
    title: 'Floral Setup'
  },
  {
    src: '/images/w6.jpg',
    fallback: '/images/w7.jpg',
    alt: 'Reception style Indian wedding photo with elegant ambience',
    title: 'Reception Vibe'
  },
  {
    src: '/images/w7.avif',
    fallback: '/images/w7.jpg',
    alt: 'Traditional Indian wedding portrait with rich cultural attire',
    title: 'Traditional Portrait'
  },
  {
    src: '/images/w7.jpg',
    fallback: '/images/w8.jpg',
    alt: 'Indian wedding photo with bride and groom in festive setting',
    title: 'Bride and Groom'
  },
  {
    src: '/images/w8.jpg',
    fallback: '/images/w9.jpg',
    alt: 'Bright Indian wedding décor and celebration scene',
    title: 'Celebration Scene'
  },
  {
    src: '/images/w9.jpg',
    fallback: '/images/w1.jpg',
    alt: 'Indian wedding moment with rich details and vibrant décor',
    title: 'Grand Wedding Moment'
  }
];

const services = [
  {
    title: 'Mandap & Stage Design',
    description: 'Ornate mandap stages with crystalline chandeliers, elevated platforms, golden backdrops, blue drapes, and installation of the ceremonial seating area.',
    image: venuePhotos[0].src,
    fallback: venuePhotos[0].fallback
  },
  {
    title: 'Venue Decoration',
    description: 'Complete marriage hall transformation with premium blue and gold themes, custom entrance arches, strategic décor placement, and Instagram-worthy installations.',
    image: venuePhotos[1].src,
    fallback: venuePhotos[1].fallback
  },
  {
    title: 'Dramatic Lighting Design',
    description: 'Professional stage lighting systems, crystal uplighting effects, dramatic spotlights on mandap, LED ambiance throughout the marriage hall venue.',
    image: venuePhotos[2].src,
    fallback: venuePhotos[2].fallback
  },
  {
    title: 'Floral & Arch Installation',
    description: 'Premium flower arrangements, hanging installations over mandap, ornate entrance arches, cascading floral elements, and botanical theme integration.',
    image: venuePhotos[3].src,
    fallback: venuePhotos[3].fallback
  },
  {
    title: 'Reception Setup',
    description: 'Elegant reception hall design with sophisticated table arrangements, premium seating, coordinated linens, dancing floor, and entertainment zone setup.',
    image: venuePhotos[4].src,
    fallback: venuePhotos[4].fallback
  },
  {
    title: 'Indian Wedding Hall',
    description: 'Authentic Indian wedding celebration venue with vibrant traditional decorations, festive ambiance, traditional color themes, and cultural celebration setup.',
    image: venuePhotos[5].src,
    fallback: venuePhotos[5].fallback
  },
  {
    title: 'Indian Bride Styling',
    description: 'Complete bridal preparation area with makeup station, jewelry display, and traditional attire arrangement for Indian wedding ceremonies.',
    image: venuePhotos[6].src,
    fallback: venuePhotos[6].fallback
  },
  {
    title: 'Traditional Ceremony Setup',
    description: 'Authentic Indian wedding ceremony arrangements with guest seating, ritual areas, spiritual elements, and traditional decor for meaningful celebrations.',
    image: venuePhotos[7].src,
    fallback: venuePhotos[7].fallback
  },
  {
    title: 'Celebration & Reception',
    description: 'Complete couple celebration area with photography backdrop, lighting effects, guest dancing zone, and festive atmosphere for Indian wedding celebrations.',
    image: venuePhotos[8].src,
    fallback: venuePhotos[8].fallback
  }
];

const gallery: GalleryItem[] = venuePhotos;

const packages: Package[] = [
  {
    name: 'Basic',
    price: '₹1.5L',
    description: 'Marriage hall access with standard setup, basic stage decoration, and essential lighting for intimate gatherings.',
    features: ['Venue access', 'Basic mandap setup', 'Standard lighting', 'Support staff']
  },
  {
    name: 'Premium',
    price: '₹3.5L',
    description: 'Sophisticated marriage hall with elevated decor, theatrical lighting, floral installations, and staged mandap design.',
    features: ['Premium mandap design', 'Entrance decoration', 'Dramatic lighting', 'Floral installations'],
    featured: true
  },
  {
    name: 'Royal',
    price: '₹6L+',
    description: 'Our ultimate marriage hall package with cinematic chandeliers, premium stage design, coordinated reception setup, and dedicated planner.',
    features: ['Crystal chandelier setup', 'Full decor concept', 'Reception coordination', 'Dedicated planner']
  }
];

const testimonials: Testimonial[] = [
  {
    quote:
      'The lawn looked magical at sunset. The team executed every detail with calm confidence and premium taste.',
    name: 'Aarav & Naina',
    role: 'Venue Host'
  },
  {
    quote:
      'Our guests kept complimenting the décor, lighting, and food. It felt elegant without losing warmth.',
    name: 'Meera Sharma',
    role: 'Family Host'
  },
  {
    quote:
      'From entry to stage, everything looked cinematic. The venue made planning feel effortless and polished.',
    name: 'Kabir S.',
    role: 'Event Planner'
  }
];

const heroHeadingLines = ['Make Your Dream', 'Wedding Come True'];

function ThemeSwitcher() {
  const [theme, setTheme] = useState<string>('cream');

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const current = document.documentElement.dataset.theme ?? 'cream';
      setTheme(current);
      document.documentElement.dataset.theme = current;
    }
  }, []);

  function apply(t: string) {
    setTheme(t);
    if (typeof document !== 'undefined') document.documentElement.dataset.theme = t;
  }

  return (
    <div className="flex items-center gap-2">
      <button
        aria-label="Cream theme"
        type="button"
        onClick={() => apply('cream')}
        className={`h-8 w-8 rounded-full border transition-all ${theme === 'cream' ? 'ring-2 ring-offset-1' : ''}`}
        style={{ background: 'linear-gradient(180deg,var(--bg-1),var(--bg-2))' }}
      />
      <button
        aria-label="Golden theme"
        type="button"
        onClick={() => apply('gold')}
        className={`h-8 w-8 rounded-full border transition-all ${theme === 'gold' ? 'ring-2 ring-offset-1' : ''}`}
        style={{ background: 'linear-gradient(180deg,var(--accent),var(--accent-2))' }}
      />
      <button
        aria-label="Pink theme"
        type="button"
        onClick={() => apply('pink')}
        className={`h-8 w-8 rounded-full border transition-all ${theme === 'pink' ? 'ring-2 ring-offset-1' : ''}`}
        style={{ background: 'linear-gradient(180deg,var(--accent),var(--accent-2))' }}
      />
    </div>
  );
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="section-title text-rise">{title}</h2>
      <p className="section-copy">{copy}</p>
    </div>
  );
}

function SocialIcon({ label }: { label: string }) {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-500 bg-blue-200 text-xs font-semibold text-blue-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-300">
      {label}
    </span>
  );
}

export default function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const heroTitleRef = useRef<HTMLHeadingElement | null>(null);
  const heroCopyRef = useRef<HTMLParagraphElement | null>(null);
  const heroActionsRef = useRef<HTMLDivElement | null>(null);
  const galleryModalRef = useRef<HTMLDivElement | null>(null);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [bookingOptionsOpen, setBookingOptionsOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const currentTestimonial = useMemo(() => testimonials[activeTestimonial], [activeTestimonial]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(heroTitleRef.current?.querySelectorAll('.hero-letter') ?? [], {
        y: 22,
        duration: 0.65,
        stagger: 0.02,
        ease: 'power3.out'
      });

      gsap.utils.toArray<HTMLElement>('.text-rise').forEach((element) => {
        gsap.fromTo(
          element,
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: element === heroTitleRef.current
              ? undefined
              : {
                  trigger: element,
                  start: 'top 85%'
                }
          }
        );
      });

      gsap.from(heroCopyRef.current, {
        y: 24,
        autoAlpha: 0,
        duration: 0.9,
        delay: 0.2,
        ease: 'power2.out'
      });
      gsap.from(heroActionsRef.current?.children ?? [], {
        y: 18,
        duration: 0.75,
        stagger: 0.12,
        delay: 0.35,
        ease: 'power2.out'
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 36, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%'
            }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.hover-card').forEach((card) => {
        const enter = () =>
          gsap.to(card, {
            y: -10,
            scale: 1.01,
            duration: 0.28,
            ease: 'power2.out'
          });
        const leave = () =>
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.28,
            ease: 'power2.out'
          });

        card.addEventListener('mouseenter', enter);
        card.addEventListener('mouseleave', leave);
      });

      gsap.from('.gallery-tile', {
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 78%'
        },
        y: 30,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power2.out'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!selectedImage && !bookingOptionsOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
        setBookingOptionsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingOptionsOpen, selectedImage]);

  return (
    <main ref={heroRef} className="overflow-x-hidden">
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <SmartImage
            src={venuePhotos[0].src}
            fallback={venuePhotos[0].fallback}
            alt="Stunning Indian marriage hall with blue and gold decorations and chandeliers"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,37,120,0.85),rgba(0,37,120,0.5),rgba(255,255,255,0.08))]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.25),transparent_42%)]" />
        </div>

        <header className="container-shell relative z-10 flex items-center justify-between py-6 text-white">
          <div>
            <p className="text-xs uppercase tracking-[0.5em]" style={{ color: '#d4af37' }}>
              Royal Marriage Lawn
            </p>
            <p className="mt-1 text-sm text-white/90">Premium wedding venue</p>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-white/90 md:flex">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
            <ThemeSwitcher />
          </nav>
        </header>

        <div className="container-shell relative z-10 flex min-h-[calc(100vh-88px)] items-center py-16">
          <div className="max-w-4xl text-white">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] backdrop-blur-md" style={{ color: '#d4af37' }}>
              Premium marriage hall venue for grand Hindu weddings
            </span>
            <h1 ref={heroTitleRef} className="mt-6 max-w-2xl text-4xl font-semibold tracking-[-0.04em] leading-[1.02] sm:text-5xl lg:text-6xl">
              <span className="sr-only">Make Your Dream Wedding Come True</span>
              {heroHeadingLines.map((line) => (
                <span key={line} className="block overflow-hidden" aria-hidden="true">
                  {line.split('').map((character, index) =>
                    character === ' ' ? (
                      <span key={`${line}-${index}`} className="inline-block w-[0.36em]" />
                    ) : (
                      <span key={`${line}-${character}-${index}`} className="hero-letter inline-block will-change-transform">
                        {character}
                      </span>
                    )
                  )}
                </span>
              ))}
            </h1>
            <p ref={heroCopyRef} className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              Experience the finest marriage hall venue in the region. Featuring ornate mandap stages, crystal chandeliers, theatrical lighting, and sophisticated blue and gold décor for unforgettable Hindu wedding ceremonies.
            </p>
            <div ref={heroActionsRef} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button type="button" onClick={() => setBookingOptionsOpen(true)} className="premium-button">
                Book Now
              </button>
              <a href="#gallery" className="premium-button-ghost">
                Explore Venue
              </a>
            </div>
            {selectedPackage ? <p className="mt-5 text-sm text-olive-100">Selected package: {selectedPackage}</p> : null}
          </div>
        </div>
      </section>

      <section className="section-shell reveal-section bg-gradient-to-b from-white/40 via-blue-50/40 to-white/50">
        <div className="container-shell">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow="Featured Image"
                title="A fresh Indian wedding photo added to the homepage."
                copy="This new featured image is placed separately from the gallery so it is easy to spot and clearly added from my side."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {['Traditional celebration', 'Premium décor', 'Wedding atmosphere', 'Cinematic styling'].map((item) => (
                  <div key={item} className="glass-card rounded-3xl border-blue-300 px-5 py-4 text-sm font-medium text-blue-800">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] glass-card border-blue-300 p-4 shadow-[0_24px_70px_rgba(56,189,248,0.18)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]">
                <SmartImage
                  src="/images/featured-indian-wedding.jpg"
                  fallback="/images/w7.jpg"
                  alt="Featured Indian wedding celebration with elegant couple portrait and festive décor"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-shell reveal-section bg-gradient-to-b from-white/50 via-blue-50/40 to-white/50">
        <div className="container-shell">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem] glass-card p-4 border-blue-300">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]">
                <Image
                  src={venuePhotos[1].src}
                  alt="Ornate Indian marriage hall with mandap stage and chandeliers"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="About the Venue"
                title="A premium marriage hall venue with cinematic Hindu wedding aesthetics."
                copy="Our luxury marriage lawn features ornate mandaps, theatrical lighting systems, premium blue and gold decor, and dedicated spaces for ceremonies, receptions, and celebrations. Every element is designed for elegance and unforgettable moments."
              />
              <div className="grid gap-4 sm:grid-cols-3">
                {['Expansive lawn', 'Decor-led setup', 'Luxury hospitality'].map((item) => (
                  <div key={item} className="glass-card rounded-3xl p-5 text-sm font-medium text-blue-700">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell reveal-section bg-gradient-to-b from-blue-50/40 via-white/30 to-blue-50/40">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Marriage Hall Showcase"
            title="Cinematic venues designed for unforgettable Hindu wedding ceremonies."
            copy="Our premium marriage halls feature blue and gold themes with theatrical lighting, ornate mandaps, and breathtaking stage designs."
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <div className="reveal-section">
              <div className="relative overflow-hidden rounded-[2rem] glass-card border-blue-300">
                <div className="relative aspect-video overflow-hidden rounded-[1.6rem]">
                  <SmartImage 
                    src={venuePhotos[2].src} 
                    fallback={venuePhotos[2].fallback} 
                    alt="Cinematic marriage hall with blue drapes and chandeliers" 
                    fill 
                    className="object-cover" 
                    sizes="(max-width: 1024px) 100vw, 50vw" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-transparent" />
                </div>
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-blue-900">Theatrical Mandap Stages</h3>
              <p className="mt-3 text-base leading-7 text-stone-600">Experience elevated marriage ceremonies with our ornate mandap setups featuring crystal chandeliers, premium drapes, and sophisticated stage lighting that creates a cinematic ambiance for every moment.</p>
              <ul className="mt-5 space-y-2 text-sm text-stone-700">
                <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-blue-600" />Crystal chandelier installations</li>
                <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-blue-600" />Premium floral arches and installations</li>
                <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-blue-600" />Dramatic theatrical lighting systems</li>
              </ul>
            </div>
            <div className="reveal-section">
              <div className="relative overflow-hidden rounded-[2rem] glass-card border-blue-300">
                <div className="relative aspect-video overflow-hidden rounded-[1.6rem]">
                  <SmartImage 
                    src={venuePhotos[3].src} 
                    fallback={venuePhotos[3].fallback} 
                    alt="Marriage hall entrance with blue and gold decorations" 
                    fill 
                    className="object-cover" 
                    sizes="(max-width: 1024px) 100vw, 50vw" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-transparent" />
                </div>
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-blue-900">Grand Entrance Concepts</h3>
              <p className="mt-3 text-base leading-7 text-stone-600">Welcome your guests through elaborate entrance installations with towering gold columns, ornate arches, and strategic lighting that sets the tone for a grand celebration.</p>
              <ul className="mt-5 space-y-2 text-sm text-stone-700">
                <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-blue-600" />Custom entrance arches and columns</li>
                <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-blue-600" />Ornamental flower installations</li>
                <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-blue-600" />LED and uplighting effects</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <div className="order-last reveal-section lg:order-first">
              <h3 className="text-2xl font-semibold text-blue-900">Premium Reception Halls</h3>
              <p className="mt-3 text-base leading-7 text-stone-600">Host elegant receptions in our sophisticated dining spaces with coordinated table settings, ambient lighting, and seamless decor continuity from ceremony to celebration.</p>
              <ul className="mt-5 space-y-2 text-sm text-stone-700">
                <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-blue-600" />Customizable table arrangements</li>
                <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-blue-600" />Coordinated ambient lighting</li>
                <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-blue-600" />DJ and entertainment setup</li>
              </ul>
            </div>
            <div className="reveal-section">
              <div className="relative overflow-hidden rounded-[2rem] glass-card border-blue-300">
                <div className="relative aspect-video overflow-hidden rounded-[1.6rem]">
                  <SmartImage 
                    src={venuePhotos[4].src} 
                    fallback={venuePhotos[4].fallback} 
                    alt="Elegant reception hall with golden chandeliers and blue ambiance" 
                    fill 
                    className="object-cover" 
                    sizes="(max-width: 1024px) 100vw, 50vw" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 rounded-[2rem] glass-card border-blue-300 bg-gradient-to-r from-blue-100/80 to-white/80 p-10">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-2xl font-bold text-blue-700">48+</span>
                </div>
                <p className="mt-4 font-semibold text-stone-900">Successful Marriages</p>
                <p className="mt-1 text-sm text-stone-600">Elegant ceremonies celebrated annually</p>
              </div>
              <div className="text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-2xl font-bold text-blue-700">300+</span>
                </div>
                <p className="mt-4 font-semibold text-stone-900">Guest Capacity</p>
                <p className="mt-1 text-sm text-stone-600">Spacious marriage halls for any celebration size</p>
              </div>
              <div className="text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-2xl font-bold text-blue-700">99%</span>
                </div>
                <p className="mt-4 font-semibold text-stone-900">Client Satisfaction</p>
                <p className="mt-1 text-sm text-stone-600">Rated for premium service and execution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-shell reveal-section bg-gradient-to-b from-transparent via-blue-50/30 to-transparent">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Services"
            title="Cinematic marriage hall services for magnificent Hindu wedding celebrations."
            copy="From theatrical mandaps and crystal chandeliers to dramatic lighting and ornate entrances, we create breathtaking marriage hall setups that turn your vision into a cinematic celebration."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="hover-card glass-card group overflow-hidden rounded-[1.75rem] border-blue-300 hover:border-blue-400 transition-all">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SmartImage src={service.image} fallback={service.fallback} alt={service.title} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 1280px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-blue-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="section-shell reveal-section bg-gradient-to-b from-blue-50/40 via-white/30 to-blue-50/40">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Hall Photos"
            title="Indian marriage hall photos showing the full venue, stage, and décor options."
            copy="Browse the original hall photos to view mandaps, entrances, reception layouts, and premium blue and gold setups before you book."
          />
          <div className="gallery-grid mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {gallery.map((item) => (
              <button
                key={item.title}
                type="button"
                className="gallery-tile group relative overflow-hidden rounded-[1.5rem] text-left shadow-[0_22px_70px_rgba(0,56,168,0.22)]"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative aspect-[4/5]">
                  <SmartImage src={item.src} fallback={item.fallback} alt={item.alt} fill className="object-cover transition duration-500 group-hover:scale-110" sizes="(max-width: 1280px) 100vw, 33vw" />
                  <div className="theme-overlay" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <p className="text-sm uppercase tracking-[0.3em] text-blue-100/90">Hall Photo</p>
                    <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell reveal-section bg-gradient-to-b from-white/50 via-blue-50/40 to-white/50">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Packages"
            title="Transparent packages tailored for different celebration sizes and styles."
            copy="Whether you want a cozy gathering or a full luxury wedding, there is a package shaped to fit your vision."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((item) => (
              <article
                key={item.name}
                className={`hover-card rounded-[1.75rem] p-7 ${
                  item.featured ? 'glass-card border-blue-300 bg-gradient-to-br from-blue-100/80 to-blue-50/60 shadow-glow' : 'glass-card bg-white/80 border-blue-300'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-blue-700">{item.name}</p>
                    <h3 className="mt-3 text-3xl font-semibold text-stone-900">{item.price}</h3>
                  </div>
                  {item.featured ? <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">Most Popular</span> : null}
                </div>
                <p className="mt-5 text-sm leading-7 text-stone-600">{item.description}</p>
                <ul className="mt-6 space-y-3 text-sm text-stone-700">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="premium-button mt-8 w-full">
                  Enquire Now
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section-shell reveal-section bg-gradient-to-b from-transparent via-blue-50/30 to-transparent">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by families and planners for premium marriage hall venue excellence."
            copy="Real testimonials from families who hosted memorable Hindu wedding ceremonies in our venue."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="glass-card rounded-[2rem] p-8 sm:p-10 border-blue-300">
              <p className="text-lg leading-8 text-stone-700 sm:text-xl">“{currentTestimonial.quote}”</p>
              <div className="mt-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-stone-900">{currentTestimonial.name}</p>
                  <p className="text-sm text-stone-500">{currentTestimonial.role}</p>
                </div>
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveTestimonial(index)}
                      className={`h-2.5 rounded-full transition-all ${index === activeTestimonial ? 'w-10 bg-blue-600' : 'w-2.5 bg-stone-300'}`}
                      aria-label={`Show testimonial ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </article>
            <div className="grid gap-6">
              <div className="glass-card rounded-[1.5rem] p-6 border-blue-300 bg-gradient-to-br from-white/90 to-blue-100/60">
                <p className="text-sm uppercase tracking-[0.3em] text-blue-700">Venue highlights</p>
                <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                  {[
                    ['200+', 'Guest capacity'],
                    ['24/7', 'Support team'],
                    ['5-star', 'Styling feel'],
                    ['100%', 'Customizable']
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 p-4">
                      <p className="text-2xl font-semibold text-blue-900">{value}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.24em] text-blue-700">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-card rounded-[1.5rem] p-6 border-blue-300 bg-gradient-to-br from-white/90 to-blue-100/60">
                <p className="text-sm uppercase tracking-[0.3em] text-blue-700">Current vibe</p>
                <p className="mt-4 text-lg font-semibold text-stone-900">Premium blue. Golden accents. Elegant lighting. Luxury hospitality.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-shell reveal-section pb-24 bg-gradient-to-b from-white/50 via-blue-50/40 to-white/50">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Contact"
            title="Let's create your perfect marriage hall celebration with elegance and precision."
            copy="Book a venue walkthrough, discuss customizations, or reserve your date. Our team will help craft the ideal setting for your Hindu wedding ceremony."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <form className="glass-card rounded-[2rem] p-7 sm:p-10 border-blue-300">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-stone-700">
                  Name
                  <input type="text" placeholder="Your full name" className="rounded-2xl border border-stone-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-200" />
                </label>
                <label className="grid gap-2 text-sm font-medium text-stone-700">
                  Email
                  <input type="email" placeholder="you@example.com" className="rounded-2xl border border-stone-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-200" />
                </label>
              </div>
              <label className="mt-5 grid gap-2 text-sm font-medium text-stone-700">
                Message
                <textarea rows={6} placeholder="Tell us about your wedding vision" className="rounded-2xl border border-stone-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-200" />
              </label>
              <button type="submit" className="premium-button mt-6 w-full sm:w-auto">
                Send Inquiry
              </button>
            </form>
            <div className="grid gap-6">
              <div className="glass-card rounded-[2rem] p-7 sm:p-10 border-blue-300">
                <p className="text-sm uppercase tracking-[0.3em] text-blue-700">Visit us</p>
                <h3 className="mt-3 text-2xl font-semibold text-stone-900">Royal Marriage Lawn</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-stone-600">
                  123 Celebration Road, Garden District, Your City. Open for site visits, décor walkthroughs, and package consultations.
                </p>
                <div className="mt-6 space-y-3 text-sm text-stone-700">
                  <p>Phone: +91 98765 43210</p>
                  <p>Email: hello@royalmarriagelawn.com</p>
                  <p>Timings: 10:00 AM - 8:00 PM</p>
                </div>
              </div>
              <div className="glass-card rounded-[2rem] p-7 sm:p-10 border-blue-300">
                <p className="text-sm uppercase tracking-[0.3em] text-blue-700">Follow us</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <SocialIcon label="IG" />
                  <SocialIcon label="FB" />
                  <SocialIcon label="YT" />
                  <SocialIcon label="X" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-blue-300 bg-white/70 py-10 backdrop-blur">
        <div className="container-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold text-stone-900">Royal Marriage Lawn</p>
            <p className="mt-1 text-sm text-stone-500">Luxury wedding venue frontend built with Next.js.</p>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-stone-600">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>

      {selectedImage ? (
        <div
          ref={galleryModalRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="glass-card relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-stone-800 shadow-sm"
            >
              Close
            </button>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
              <Image src={selectedImage.src} alt={selectedImage.alt} fill className="object-cover" sizes="100vw" />
            </div>
            <div className="p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-700">{selectedImage.title}</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">Experience the premium marriage hall ambiance with ornate mandap staging, dramatic lighting design, and sophisticated blue and gold décor throughout.</p>
            </div>
          </div>
        </div>
      ) : null}

      {bookingOptionsOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 px-4 py-6 backdrop-blur-sm"
          onClick={() => setBookingOptionsOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="glass-card w-full max-w-3xl rounded-[2rem] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-700">Book now options</p>
                <h3 className="mt-3 text-2xl font-semibold text-stone-900">Choose your marriage hall package</h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-stone-600">
                  Select a package to customize your marriage hall venue setup, decorations, and hospitality services.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingOptionsOpen(false)}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-700 shadow-sm"
              >
                Close
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {packages.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setSelectedPackage(item.name);
                    setBookingOptionsOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`rounded-[1.5rem] border p-5 text-left transition duration-300 hover:-translate-y-1 ${
                    item.featured
                      ? 'border-blue-300 bg-blue-100 shadow-glow'
                      : 'border-stone-200 bg-white hover:border-blue-300 hover:bg-blue-50/60'
                  }`}
                >
                  <p className="text-sm uppercase tracking-[0.28em] text-blue-700">{item.name}</p>
                  <p className="mt-3 text-2xl font-semibold text-stone-900">{item.price}</p>
                  <p className="mt-3 text-sm leading-6 text-stone-600">{item.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
