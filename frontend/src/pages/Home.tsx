import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Target, Users, Sparkles, ArrowRight, Building2, Globe, Clock,
  Brain, Code, Rocket, Star, Briefcase,
  Menu, Sun, Moon,
  TrendingUp, Wand2
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface JobAd {
  id: string;
  title: string;
  company: string;
  logo: string;
  logoBg: string;
  location: string;
  type: 'Full-time' | 'Remote' | 'Internship' | 'Contract';
  salary: string;
  description: string;
  tags: string[];
  matchScore?: number;
  featured?: boolean;
  postedAt: string;
}

interface Feature {
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  color: 'primary' | 'secondary' | 'accent';
  gradient: string;
}

interface Stat {
  label: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: string;
}

const jobAds: JobAd[] = [
  {
    id: '1',
    title: 'Senior Full Stack Engineer',
    company: 'Vercel',
    logo: 'V',
    logoBg: 'from-purple-500 to-pink-500',
    location: 'San Francisco · Remote',
    type: 'Full-time',
    salary: '$180k - $250k',
    description: 'Build the future of web development. Work on Next.js, Turbopack, and the Vercel platform. Impact millions of developers worldwide.',
    tags: ['React', 'TypeScript', 'Rust', 'Go', 'Kubernetes'],
    matchScore: 94,
    featured: true,
    postedAt: '2h ago'
  },
  {
    id: '2',
    title: 'Backend Engineer - AI Platform',
    company: 'Anthropic',
    logo: 'A',
    logoBg: 'from-amber-500 to-orange-500',
    location: 'San Francisco · Hybrid',
    type: 'Full-time',
    salary: '$200k - $300k',
    description: 'Build scalable infrastructure for Claude. Work on distributed systems, ML inference, and safety systems at the frontier of AI.',
    tags: ['Python', 'Rust', 'Kubernetes', 'MLOps', 'Distributed Systems'],
    matchScore: 87,
    featured: true,
    postedAt: '5h ago'
  },
  {
    id: '3',
    title: 'Frontend Engineer',
    company: 'Linear',
    logo: 'L',
    logoBg: 'from-cyan-500 to-blue-500',
    location: 'Remote · Worldwide',
    type: 'Full-time',
    salary: '$150k - $220k',
    description: 'Craft delightful, performant interfaces. Work on real-time sync, collaborative editing, and the fastest issue tracker ever built.',
    tags: ['React', 'TypeScript', 'WASM', 'Canvas', 'Electron'],
    matchScore: 91,
    featured: false,
    postedAt: '1d ago'
  },
  {
    id: '4',
    title: 'DevOps / Platform Engineer',
    company: 'Temporal',
    logo: 'T',
    logoBg: 'from-emerald-500 to-teal-500',
    location: 'Seattle · Remote',
    type: 'Full-time',
    salary: '$160k - $230k',
    description: 'Build durable execution platform. Work on workflow orchestration, fault tolerance, and developer experience at scale.',
    tags: ['Go', 'Kubernetes', 'gRPC', 'PostgreSQL', 'Temporal'],
    matchScore: 82,
    featured: false,
    postedAt: '2d ago'
  },
  {
    id: '5',
    title: 'ML Engineer - Recommendations',
    company: 'Spotify',
    logo: 'S',
    logoBg: 'from-green-500 to-emerald-500',
    location: 'New York · Hybrid',
    type: 'Full-time',
    salary: '$170k - $240k',
    description: 'Power music discovery for 500M+ users. Build ML systems for personalization, content understanding, and real-time recommendations.',
    tags: ['Python', 'TensorFlow', 'Kubernetes', 'BigQuery', 'MLOps'],
    matchScore: 79,
    featured: false,
    postedAt: '3d ago'
  },
  {
    id: '6',
    title: 'Founding Engineer',
    company: 'Cursor (Anysphere)',
    logo: 'C',
    logoBg: 'from-indigo-500 to-purple-500',
    location: 'San Francisco · Onsite',
    type: 'Full-time',
    salary: '$150k - $250k + Equity',
    description: 'Build the AI-first code editor. Work on LLM integrations, code generation, and the future of software development.',
    tags: ['TypeScript', 'Rust', 'Electron', 'LLMs', 'AST'],
    matchScore: 96,
    featured: true,
    postedAt: '1h ago'
  },
  {
    id: '7',
    title: 'Security Engineer',
    company: 'Cloudflare',
    logo: 'CF',
    logoBg: 'from-orange-500 to-red-500',
    location: 'London · Remote',
    type: 'Full-time',
    salary: '$140k - $200k',
    description: 'Protect 20% of the internet. Work on DDoS mitigation, WAF, Zero Trust, and cryptographic protocols at massive scale.',
    tags: ['Go', 'Rust', 'eBPF', 'WireGuard', 'Cryptography'],
    matchScore: 75,
    featured: false,
    postedAt: '4d ago'
  },
  {
    id: '8',
    title: 'Mobile Engineer - iOS',
    company: 'Notion',
    logo: 'N',
    logoBg: 'from-slate-700 to-slate-900',
    location: 'San Francisco · Hybrid',
    type: 'Full-time',
    salary: '$160k - $230k',
    description: 'Build the mobile experience for millions. Work on offline-first architecture, real-time sync, and native performance.',
    tags: ['Swift', 'SwiftUI', 'Core Data', 'TypeScript', 'WASM'],
    matchScore: 88,
    featured: false,
    postedAt: '6h ago'
  },
];

const features: Feature[] = [
  {
    title: 'AI-Powered Matching',
    desc: 'Semantic skill analysis using embeddings + deterministic scoring. Understands context, not just keywords.',
    icon: Brain,
    color: 'primary',
    gradient: 'from-primary-500 to-primary-700'
  },
  {
    title: 'Real-time Market Data',
    desc: 'Live salary bands, skill demand trends, and hiring velocity from 50K+ job postings updated daily.',
    icon: TrendingUp,
    color: 'secondary',
    gradient: 'from-secondary-500 to-secondary-700'
  },
  {
    title: 'Gap Analysis',
    desc: 'Precise skill gaps with learning paths, time estimates, and curated resources. Close gaps in weeks, not months.',
    icon: Target,
    color: 'accent',
    gradient: 'from-accent-500 to-accent-700'
  },
  {
    title: 'Resume Intelligence',
    desc: 'ATS optimization, impact quantification, and role-specific tailoring. One resume, infinite variations.',
    icon: Wand2,
    color: 'primary',
    gradient: 'from-primary-500 to-accent-500'
  },
  {
    title: 'Interview Prep',
    desc: 'Company-specific question banks, system design templates, and mock interviews with AI feedback.',
    icon: Code,
    color: 'secondary',
    gradient: 'from-secondary-500 to-primary-500'
  },
  {
    title: 'Career Trajectory',
    desc: '5-year path modeling, compensation forecasting, and skill investment ROI. Plan with precision.',
    icon: Rocket,
    color: 'accent',
    gradient: 'from-accent-500 to-secondary-500'
  },
];

const stats: Stat[] = [
  { label: 'Engineers Matched', value: '127K+', icon: Users, trend: '+23% this month' },
  { label: 'Companies Hiring', value: '8,400+', icon: Building2, trend: '+340 new this week' },
  { label: 'Avg Match Score', value: '87%', icon: Target, trend: '+5pts vs industry' },
  { label: 'Time to Offer', value: '18 days', icon: Clock, trend: '-40% faster' },
];

// Floating orb data
const orbs = [
  { id: 1, x: '5%', y: '10%', size: 400, color: 'primary', delay: 0 },
  { id: 2, x: '90%', y: '15%', size: 300, color: 'secondary', delay: 2 },
  { id: 3, x: '80%', y: '85%', size: 350, color: 'accent', delay: 4 },
  { id: 4, x: '15%', y: '75%', size: 250, color: 'primary', delay: 1 },
  { id: 5, x: '50%', y: '50%', size: 500, color: 'secondary', delay: 3 },
];

// Particle system
const PARTICLE_COUNT = 30;

export function Home() {
  const [isDark, setIsDark] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'featured' | 'remote' | 'internship'>('all');
  const [scrolled, setScrolled] = useState(false);
  const [particles] = useState(() => Array.from({ length: PARTICLE_COUNT }, () => ({
    id: Math.random(),
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    speed: Math.random() * 0.5 + 0.1,
    opacity: Math.random() * 0.5 + 0.1,
    hue: Math.random() * 60 + 160, // teal to cyan range
  })));

  const heroRef = useRef<HTMLDivElement>(null);
  const jobsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const magneticButtons = useRef<HTMLButtonElement[]>([]);

  // Mouse move handler for parallax
  const handleMouseMove = useCallback(() => {
    // Mouse parallax disabled for performance - can be re-enabled
  }, []);

  // Scroll handler for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animations
      gsap.fromTo('.hero-title',
        { opacity: 0, y: 40, rotateX: -15 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: 'power3.out' }
      );

      gsap.fromTo('.hero-subtitle',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 0.2, ease: 'power3.out' }
      );

      gsap.fromTo('.hero-actions',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'power3.out' }
      );

      gsap.fromTo('.hero-stats',
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.6, ease: 'back.out(1.7)' }
      );

      // Floating orbs animation
      orbs.forEach((orb) => {
        gsap.to(`.orb-${orb.id}`, {
          x: `+=${Math.random() * 60 - 30}`,
          y: `+=${Math.random() * 60 - 30}`,
          rotation: `+=${Math.random() * 360 - 180}`,
          duration: 20 + Math.random() * 20,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: orb.delay,
        });
      });

      // Scroll-triggered section reveals
      gsap.utils.toArray('.section-reveal').forEach((el: any) => {
        gsap.fromTo(el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });

      // Stagger cards
      gsap.utils.toArray('.job-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: jobsRef.current,
              start: 'top 75%',
            }
          }
        );
      });

      // Feature cards
      gsap.utils.toArray('.feature-card').forEach((card: any, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 40, rotateY: -10 },
          {
            opacity: 1,
            y: 0,
            rotateY: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: featuresRef.current,
              start: 'top 75%',
            }
          }
        );
      });

      // Counter animations
      gsap.utils.toArray('.stat-value').forEach((el: any) => {
        const target = parseFloat(el.dataset.value || '0');
        const suffix = el.dataset.suffix || '';
        gsap.fromTo({ val: 0 },
          { val: target },
          {
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
            onUpdate: function() {
              el.textContent = Math.round(this.targets()[0].val) + suffix;
            }
          }
        );
      });

      // Magnetic buttons
      magneticButtons.current.forEach(btn => {
        if (!btn) return;
        const magnetic = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
        };
        const reset = () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
        btn.addEventListener('mousemove', magnetic);
        btn.addEventListener('mouseleave', reset);
      });

      // Parallax on hero
      gsap.to('.hero-bg-layer', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        }
      });
    });

    return () => ctx.revert();
  }, []);

  // Filter jobs
  const filteredJobs = jobAds.filter(job => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'featured') return job.featured;
    if (activeFilter === 'remote') return job.type === 'Remote';
    if (activeFilter === 'internship') return job.type === 'Internship';
    return true;
  });

  const filters = [
    { key: 'all', label: 'All', count: jobAds.length },
    { key: 'featured', label: 'Featured', count: jobAds.filter(j => j.featured).length },
    { key: 'remote', label: 'Remote', count: jobAds.filter(j => j.type === 'Remote').length },
    { key: 'internship', label: 'Internships', count: jobAds.filter(j => j.type === 'Internship').length },
  ] as const;

  return (
    <div className={cn('min-h-screen relative overflow-x-hidden', isDark ? 'dark' : '')} onMouseMove={handleMouseMove}>
      {/* Animated Background Particles */}
      <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
        {/* Mesh gradient orbs */}
        {orbs.map(orb => (
          <motion.div
            key={orb.id}
            className={cn(
              'orb orb-fixed rounded-full blur-3xl opacity-30',
              `orb-${orb.id}`,
              `bg-gradient-to-br from-${orb.color}-400/50 to-${orb.color}-600/30`
            )}
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              transformOrigin: 'center center',
            }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 1.5, delay: orb.delay, ease: 'easeOut' }}
          />
        ))}

        {/* Floating particles */}
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="particle fixed rounded-full pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: `hsl(${p.hue}, 70%, 50%)`,
              opacity: p.opacity,
            }}
            animate={{
              y: [-100, 100],
              x: [0, Math.random() * 20 - 10],
              opacity: [p.opacity, 0, p.opacity],
            }}
            transition={{
              duration: 20 / p.speed,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 10,
            }}
          />
        ))}

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(15,23,42,0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15,23,42,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 100% 80% at 50% 0%, black 30%, transparent 100%)',
        }} />
      </div>

      {/* Navbar */}
      <header className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl border-b border-surface-200/50 dark:border-dark-700/50 shadow-lg' : 'bg-transparent'
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2" aria-label="HireTrack AI Home">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center relative overflow-hidden">
                <Target className="w-5 h-5 text-white" />
                <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" animate={{ x: ['-100%', '100%'] }} transition={{ duration: 3, repeat: Infinity }} />
              </div>
              <span className="font-bold text-xl text-surface-900 dark:text-white hidden sm:block">HireTrack AI</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link to="/match" className="px-4 py-2 rounded-lg text-sm font-medium text-surface-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-surface-100 dark:hover:bg-dark-800 transition-colors">
                Skill Match
              </Link>
              <Link to="/jobs" className="px-4 py-2 rounded-lg text-sm font-medium text-surface-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-surface-100 dark:hover:bg-dark-800 transition-colors">
                Jobs
              </Link>
              <Link to="/resume" className="px-4 py-2 rounded-lg text-sm font-medium text-surface-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-surface-100 dark:hover:bg-dark-800 transition-colors">
                Resume
              </Link>
              <Link to="/analytics" className="px-4 py-2 rounded-lg text-sm font-medium text-surface-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-surface-100 dark:hover:bg-dark-800 transition-colors">
                Analytics
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg bg-surface-100 dark:bg-dark-800 text-surface-600 dark:text-dark-300 hover:bg-surface-200 dark:hover:bg-dark-700 transition-colors"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <Link to="/match">
                <Button className="btn-primary" size="lg">
                  <Sparkles className="w-4 h-4" />
                  Start Free Analysis
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <button className="lg:hidden p-2 rounded-lg text-surface-600 dark:text-dark-300 hover:bg-surface-100 dark:hover:bg-dark-800">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20">
        <div className="absolute inset-0 -z-10 hero-bg-layer">
          {/* Large aurora gradients */}
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary-400/20 via-transparent to-accent-400/20 blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-secondary-400/15 via-transparent to-primary-400/15 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-accent-400/15 via-transparent to-secondary-400/15 blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
          {/* Hero Content */}
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <motion.div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-dark-800/80 backdrop-blur-xl border border-surface-200/50 dark:border-dark-700/50 mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <motion.span className="w-2 h-2 rounded-full bg-primary-500" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
              <span className="text-sm font-medium text-surface-700 dark:text-dark-300">New: AI Career Coach — Personalized guidance powered by Gemini 2.5</span>
            </motion.div>

            {/* Title */}
            <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
              <span className="text-surface-900 dark:text-white">Find Your</span>
              <br />
              <span className="gradient-text">Perfect Role</span>
              <span className="text-surface-900 dark:text-white"> in Days, Not Months</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle text-lg sm:text-xl text-surface-600 dark:text-dark-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Intelligent skill matching, real-time market data, and AI-powered career coaching.
              Join 127,000+ engineers who accelerated their careers with precision.
            </p>

            {/* Actions */}
            <div className="hero-actions flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to="/match">
                <Button className="btn-primary group w-full sm:w-auto px-8 py-4 text-lg" style={{ boxShadow: '0 8px 32px -8px rgb(20 184 166 / 0.4)' }}>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start Free Analysis
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/jobs">
                <Button variant="secondary" className="w-full sm:w-auto px-8 py-4 text-lg">
                  Browse Opportunities
                  <Briefcase className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Live Stats */}
            <div className="hero-stats grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-3xl mx-auto">
              {stats.map((stat, i) => (
                <motion.div key={stat.label} className="stat-card text-center group" initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}>
                  <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-surface-100 to-surface-50 dark:from-dark-800 dark:to-dark-900 flex items-center justify-center border border-surface-200/50 dark:border-dark-700/50 group-hover:scale-110 transition-transform">
                    <stat.icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="stat-value text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white" data-value={typeof stat.value === 'number' ? stat.value : parseFloat(String(stat.value).replace(/[^0-9.]/g, ''))} data-suffix={String(stat.value).replace(/[0-9.]/g, '')} />
                  <div className="text-sm font-medium text-surface-700 dark:text-dark-300 mt-1">{stat.label}</div>
                  {stat.trend && (
                    <motion.div className="text-xs text-primary-600 dark:text-primary-400 font-medium mt-1 flex items-center justify-center gap-1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                      <TrendingUp className="w-3 h-3" />
                      {stat.trend}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-surface-400 dark:text-dark-500" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <Mouse className="w-6 h-6" />
            <span className="text-xs font-medium">Scroll to explore</span>
          </motion.div>
        </div>
      </section>

      {/* Job Feed Section */}
      <section ref={jobsRef} className="section-reveal relative py-20 lg:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-2">Live Opportunities</h2>
              <p className="text-surface-600 dark:text-dark-400">{filteredJobs.length} roles actively hiring • Updated in real-time</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map(filter => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    activeFilter === filter.key
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                      : 'bg-white/80 dark:bg-dark-800/80 backdrop-blur-xl text-surface-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 border border-surface-200/50 dark:border-dark-700/50'
                  )}
                >
                  {filter.label}
                  <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                    {filter.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Job Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {/* View All */}
          <div className="text-center mt-12">
            <Link to="/jobs">
              <Button variant="secondary" size="lg" className="group">
                View All {jobAds.length} Opportunities
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="section-reveal relative py-20 lg:py-32 px-4">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-surface-50/50 via-transparent to-surface-50/50 dark:from-dark-900/50 dark:to-dark-900/50" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Sparkles className="w-4 h-4" />
              Why Engineers Choose HireTrack
            </motion.span>
            <motion.h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              Everything You Need to{' '}
              <span className="gradient-text">Accelerate Your Career</span>
            </motion.h2>
            <motion.p className="text-lg text-surface-600 dark:text-dark-400 max-w-2xl mx-auto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              AI-powered matching, real-time market intelligence, and personalized coaching — all in one platform.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="section-reveal relative py-20 lg:py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-accent-500/10" />
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%2314b8a6' fill-opacity='0.03'/%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div className="cta-content" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>New: AI Career Coach — Get personalized guidance</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white mb-6">
              Ready to Accelerate Your Career?
            </h2>
            <p className="text-lg text-surface-600 dark:text-dark-400 mb-10 max-w-2xl mx-auto">
              Join thousands of engineers who found their dream roles through intelligent matching.
              Your next opportunity is one analysis away.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/match">
                <Button className="btn-primary px-10 py-4 text-lg font-semibold group" style={{ boxShadow: '0 12px 40px -12px rgb(20 184 166 / 0.5)' }}>
                  <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Start Free Analysis
                </Button>
              </Link>
              <Link to="/jobs">
                <Button variant="secondary" size="lg" className="px-10 py-4 text-lg font-semibold border-2 border-surface-200 dark:border-dark-700 hover:border-primary-400 group">
                  Browse Jobs First
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <p className="mt-6 text-sm text-surface-500 dark:text-dark-500">No credit card required • 2-minute setup • Cancel anytime</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-surface-200/50 dark:border-dark-700/50 bg-white/50 dark:bg-dark-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <Link to="/" className="flex items-center gap-2 font-semibold text-lg text-surface-900 dark:text-white">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                HireTrack AI
              </Link>
              <p className="mt-4 text-surface-600 dark:text-dark-400 text-sm max-w-xs">The intelligent career platform for engineers. Match skills, find roles, grow faster.</p>
            </div>
            <div>
              <h4 className="font-semibold text-surface-900 dark:text-white mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-surface-600 dark:text-dark-400">
                <li><Link to="/match" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Skill Match</Link></li>
                <li><Link to="/jobs" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Job Board</Link></li>
                <li><Link to="/resume" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Resume Builder</Link></li>
                <li><Link to="/analytics" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Analytics</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-surface-900 dark:text-white mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-surface-600 dark:text-dark-400">
                <li><Link to="/about" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">About Us</Link></li>
                <li><Link to="/blog" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Blog</Link></li>
                <li><Link to="/careers" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Careers</Link></li>
                <li><Link to="/contact" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-surface-200/50 dark:border-dark-700/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-surface-500 dark:text-dark-500">© 2025 HireTrack AI. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-surface-400 hover:text-surface-600 dark:hover:text-dark-300 transition-colors" aria-label="Twitter"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg></a>
              <a href="#" className="text-surface-400 hover:text-surface-600 dark:hover:text-dark-300 transition-colors" aria-label="GitHub"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg></a>
              <a href="#" className="text-surface-400 hover:text-surface-600 dark:hover:text-dark-300 transition-colors" aria-label="LinkedIn"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Mouse component for scroll indicator
function Mouse({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5" y="2" width="14" height="20" rx="7" />
      <circle cx="12" cy="7" r="2" fill="currentColor">
        <animate attributeName="cy" values="7;14;7" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0;1" dur="1.5s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

// Job Card Component
interface JobCardProps {
  job: JobAd;
}

function JobCard({ job }: JobCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [magnetPos, setMagnetPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.15;
    setMagnetPos({ x, y });
  };

  const handleMouseLeave = () => {
    setMagnetPos({ x: 0, y: 0 });
  };

  const matchColor = job.matchScore && job.matchScore >= 85 ? 'success' : job.matchScore && job.matchScore >= 70 ? 'info' : 'warning';

  return (
    <motion.div
      ref={cardRef}
      className="job-card group relative"
      style={{ transform: `translate3d(${magnetPos.x}px, ${magnetPos.y}px, 0)` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <Card className="h-full flex flex-col relative overflow-hidden bg-white/70 dark:bg-dark-800/70 backdrop-blur-xl border border-surface-200/50 dark:border-dark-700/50 hover:border-primary-300/50 dark:hover:border-primary-600/50 transition-all duration-300">
        {/* Glow overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Featured badge */}
        {job.featured && (
          <div className="absolute top-4 right-4 z-10">
            <Badge variant="info" className="gap-1 px-3 py-1">
              <Star className="w-3 h-3" />
              Featured
            </Badge>
          </div>
        )}

        <CardHeader className="p-5 pb-3 relative z-10">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0', `bg-gradient-to-br ${job.logoBg}`)}>
                {job.logo}
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-surface-900 dark:text-white truncate">{job.title}</h3>
                <p className="text-primary-600 dark:text-primary-400 text-sm font-medium truncate">{job.company}</p>
              </div>
            </div>
            {job.matchScore && (
              <Badge variant={matchColor} className="whitespace-nowrap px-3 py-1.5">
                <Target className="w-3 h-3 mr-1" />
                {job.matchScore}% Match
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-5 pt-0 flex-1 flex flex-col relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="info" className="text-xs gap-1 px-2 py-1">
              <Clock className="w-2.5 h-2.5" />
              {job.type}
            </Badge>
            <Badge variant="neutral" className="text-xs gap-1 px-2 py-1">
              <Building2 className="w-2.5 h-2.5" />
              {job.location.split('•')[0].trim()}
            </Badge>
            <Badge variant="info" className="text-xs gap-1 px-2 py-1">
              <Globe className="w-2.5 h-2.5" />
              {job.salary}
            </Badge>
          </div>
          <p className="text-surface-600 dark:text-dark-400 text-sm mb-3 line-clamp-2 flex-1">{job.description}</p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {job.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="info" className="text-xs px-2 py-1">{tag}</Badge>
            ))}
            {job.tags.length > 3 && (
              <Badge variant="neutral" className="text-xs px-2 py-1 text-surface-500">+{job.tags.length - 3}</Badge>
            )}
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-surface-200/50 dark:border-dark-700/50">
            <span className="text-sm font-medium text-surface-900 dark:text-white">{job.salary}</span>
            <Link to="/match" className="btn-primary text-sm px-4 py-2 group">
              Apply
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Feature Card Component
interface FeatureCardProps {
  feature: Feature;
}

function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = feature.icon;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="feature-card group relative"
      initial={{ opacity: 0, y: 40, rotateY: -10 }}
      whileHover={{ y: -12, rotateY: 2 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card className="h-full relative overflow-hidden bg-white/60 dark:bg-dark-800/60 backdrop-blur-xl border border-surface-200/50 dark:border-dark-700/50 hover:border-primary-300/50 dark:hover:border-primary-600/50 transition-all duration-500 p-6">
        {/* Gradient border top */}
        <div className={cn('absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity', `bg-gradient-to-r ${feature.gradient}`)} />

        {/* Background glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100"
          style={{ background: `linear-gradient(135deg, ${feature.color === 'primary' ? 'var(--color-primary-500)' : feature.color === 'secondary' ? 'var(--color-secondary-500)' : 'var(--color-accent-500)'}15, transparent)` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform', `bg-gradient-to-br ${feature.gradient}`)}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-surface-900 dark:text-white mb-2">{feature.title}</h3>
        <p className="text-surface-600 dark:text-dark-400">{feature.desc}</p>

        {/* Hover indicator */}
        <motion.div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 text-primary-600 dark:text-primary-400">
          <ArrowRight className="w-5 h-5" />
        </motion.div>
      </Card>
    </motion.div>
  );
}