'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight, BrainCircuit, Building2, Code2, MapPin } from 'lucide-react';
import { useAnimationConfig } from '@/hooks/use-animation-config';
import { journey } from '@/lib/profile-data';


const highlights = [
  {
    icon: <Building2 className="w-5 h-5" />,
    title: 'Engineering Mindset',
    description: 'Experience solving operational and sustainability challenges in industrial environments.',
    tags: ['ISO 14001', 'CDP', 'PROPER', 'HSE'],
    color: '#4ade80',
    hover: 'hover:border-green-400/30 hover:shadow-[0_20px_60px_-15px_rgba(34,197,94,0.35)]',
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: 'Full-Stack Development',
    description: 'Building modern applications with scalable architecture, APIs, and responsive interfaces.',
    tags: ['Next.js', 'TypeScript', 'Go', 'PostgreSQL'],
    color: '#60a5fa',
    hover: 'hover:border-blue-400/30 hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.30)]',
  },
  {
    icon: <BrainCircuit className="w-5 h-5" />,
    title: 'AI Integration',
    description: 'Developing intelligent applications with AI-powered workflows and modern LLM integrations.',
    tags: ['RAG', 'Gemini', 'LangChain', 'LangGraph'],
    color: '#c084fc',
    hover: 'hover:border-purple-400/30 hover:shadow-[0_20px_60px_-15px_rgba(168,85,247,0.30)]',
  },
];

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];
const JOURNEY_COLORS = ['#0EA5E9', '#10B981', '#8B5CF6', 'var(--hazard)'];

/** Timeline that draws itself in chronological order once it is on screen. */
function JourneyTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const { prefersReduced } = useAnimationConfig();
  const k = prefersReduced ? 0 : 1;
  const STEP = 0.75; // seconds between milestones

  return (
    <ol ref={ref} className="grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-4">
      {journey.map((step, index) => {
        const color = JOURNEY_COLORS[index % JOURNEY_COLORS.length];
        const isNow = index === journey.length - 1;
        const delay = k * index * STEP;
        return (
          <li key={step.year} className="relative pt-5">
            {/* track + line that fills left to right */}
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-border" />
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 origin-left"
              style={{ backgroundColor: color, boxShadow: `0 0 10px color-mix(in oklab, ${color} 60%, transparent)` }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isInView ? 1 : 0 }}
              transition={{ duration: k * 1.1, delay, ease: EASE }}
            />
            {/* dot that pops as the line starts */}
            <motion.span
              aria-hidden="true"
              className="absolute -top-[5px] left-0 size-3 rounded-full"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 0 4px color-mix(in oklab, ${color} ${isNow ? 28 : 18}%, transparent)`,
              }}
              initial={{ scale: 0 }}
              animate={{ scale: isInView ? 1 : 0 }}
              transition={{ duration: k * 0.45, delay, ease: [0.34, 1.56, 0.64, 1] }}
            />
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 14 }}
              transition={{ duration: k * 0.6, delay: delay + k * 0.25, ease: EASE }}
            >
              <span className="font-mono text-xs font-semibold" style={{ color }}>
                {step.year}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold text-foreground">{step.title}</h3>
              <p className="mt-1.5 text-[0.8rem] leading-5 text-foreground/70">{step.description}</p>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const { duration, durationFast } = useAnimationConfig();

  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration, ease: 'easeOut' as const } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: durationFast, delay: i * 0.12, ease: 'easeOut' as const },
    }),
  };

  const animate = isInView ? 'visible' : 'hidden';

  return (
    <motion.section
      id="about"
      ref={ref}
      className="relative section-y section-padding scroll-mt-28 overflow-hidden"
      variants={sectionVariants}
      initial="hidden"
      animate={animate}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/5 blur-3xl rounded-full will-change-transform" />
      </div>

      <div className="relative content-container">
        {/* Header — same rhythm as Impact: eyebrow, headline with a point of view, one supporting line */}
        <motion.div variants={itemVariants} custom={0} initial="hidden" animate={animate} className="mb-12 sm:mb-16">
          <span className="section-eyebrow">Background</span>
          <h2 className="mt-4 text-[clamp(2rem,4.6vw,3rem)] font-semibold tracking-tight text-foreground">
            From Industrial Sites to Production Code
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl leading-relaxed">
            Combining analytical thinking from environmental and HSE engineering with modern software development to
            build scalable, reliable, and intelligent digital products.
          </p>
        </motion.div>

        {/* Row 1 — portrait and story share one height so the two columns read as a pair */}
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-[340px_1fr] lg:items-stretch">
          <motion.div
            variants={itemVariants}
            custom={1}
            initial="hidden"
            animate={animate}
            className="group relative mx-auto w-full max-w-sm lg:max-w-none overflow-hidden rounded-2xl border border-border bg-muted aspect-[4/5] lg:aspect-auto lg:min-h-[480px]">
            <Image
              src="/profile_picture2.jpg"
              alt="Indra Sanjaya"
              fill
              sizes="(max-width: 1024px) 90vw, 340px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              style={{ objectPosition: '50% 80%' }}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/65 via-18% to-transparent to-42% pointer-events-none" />

            {/* Viewfinder corners, the same hazard accent used on the articles */}
            <span className="pointer-events-none absolute top-3 left-3 size-4 transition-all duration-300 ease-out group-hover:size-6 motion-reduce:transition-none border-t-2 border-l-2 border-hazard" />
            <span className="pointer-events-none absolute top-3 right-3 size-4 transition-all duration-300 ease-out group-hover:size-6 motion-reduce:transition-none border-t-2 border-r-2 border-hazard" />
            <span className="pointer-events-none absolute bottom-3 left-3 size-4 transition-all duration-300 ease-out group-hover:size-6 motion-reduce:transition-none border-b-2 border-l-2 border-hazard" />
            <span className="pointer-events-none absolute bottom-3 right-3 size-4 transition-all duration-300 ease-out group-hover:size-6 motion-reduce:transition-none border-b-2 border-r-2 border-hazard" />

            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-lg font-semibold text-foreground">Indra Sanjaya</p>
              <p className="mt-1 text-sm text-foreground/80">
                Fullstack Engineer · Environmental &amp; Sustainability Engineer
              </p>
              <p className="mt-3 flex items-center gap-1.5 font-mono text-xs text-hazard">
                <MapPin className="w-3.5 h-3.5" />
                Jakarta, Indonesia
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            custom={2}
            initial="hidden"
            animate={animate}
            className="relative overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 sm:p-8 lg:p-10 flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-transparent pointer-events-none" />
            <div className="relative flex flex-1 flex-col">
              <p className="text-[clamp(1.35rem,2.6vw,1.9rem)] leading-snug font-light text-foreground">
                I started in engineering, solving large-scale environmental and industrial challenges.
              </p>
              <p className="mt-5 text-base leading-7 text-muted-foreground">
                Today, I apply that same systems thinking to build scalable software platforms, modern full-stack
                applications, and AI-powered experiences. My background in oil &amp; gas and sustainability shaped how I
                approach problem-solving — focusing on reliability, scalability, and real-world impact.
              </p>

              <div className="mt-auto pt-10">
                <p className="mb-5 font-mono text-xs tracking-[0.2em] text-hazard uppercase">The Journey</p>
                <JourneyTimeline />
              </div>

              <div className="mt-8 flex items-center gap-2 text-sm text-primary font-medium">
                <span>Building thoughtful digital systems</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Row 2 — three full-width cards, each with its own accent like the Impact cards */}
        <div className="mt-5 sm:mt-6 grid gap-4 sm:gap-6 md:grid-cols-3">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              custom={index * 0.8}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -4, transition: { duration: durationFast * 0.5 } }}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 sm:p-7 transition-[border-color,box-shadow] duration-500 ${item.hover}`}>
              {/* accent line that fills left to right */}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5" style={{ backgroundColor: `${item.color}26` }}>
                <motion.span
                  className="block h-full origin-left"
                  style={{ backgroundColor: item.color, boxShadow: `0 0 12px ${item.color}99` }}
                  variants={{
                    hidden: { scaleX: 0 },
                    visible: { scaleX: 1, transition: { duration: durationFast * 3.5, delay: 0.2, ease: EASE } },
                  }}
                />
              </span>
              <div
                className="mb-5 flex size-11 items-center justify-center rounded-xl"
                style={{ color: item.color, backgroundColor: `${item.color}1a` }}>
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-2.5 py-0.5 text-xs"
                    style={{ color: item.color, borderColor: `${item.color}40`, backgroundColor: `${item.color}0d` }}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
