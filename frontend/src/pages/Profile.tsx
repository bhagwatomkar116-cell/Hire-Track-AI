import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Calendar, Award, Edit2, ChevronRight, Star, Zap, ExternalLink, Target, BookOpen, Code, GitBranch } from 'lucide-react';
import { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  proficiency: number;
  category: 'frontend' | 'backend' | 'devops' | 'tools';
  years: number;
  lastUsed: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  bgColor: string;
  date: string;
  type: 'milestone' | 'certification' | 'project' | 'recognition';
  link?: string;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
  achievements: string[];
  current: boolean;
}

const skills: Skill[] = [
  { name: 'TypeScript', proficiency: 95, category: 'frontend', years: 5, lastUsed: 'Current' },
  { name: 'React', proficiency: 90, category: 'frontend', years: 4, lastUsed: 'Current' },
  { name: 'Next.js', proficiency: 85, category: 'frontend', years: 3, lastUsed: 'Current' },
  { name: 'Node.js', proficiency: 90, category: 'backend', years: 5, lastUsed: 'Current' },
  { name: 'Python', proficiency: 85, category: 'backend', years: 4, lastUsed: '6 months ago' },
  { name: 'PostgreSQL', proficiency: 80, category: 'backend', years: 4, lastUsed: 'Current' },
  { name: 'Redis', proficiency: 75, category: 'backend', years: 3, lastUsed: 'Current' },
  { name: 'Docker', proficiency: 80, category: 'devops', years: 4, lastUsed: 'Current' },
  { name: 'AWS', proficiency: 70, category: 'devops', years: 3, lastUsed: 'Current' },
  { name: 'Kubernetes', proficiency: 60, category: 'devops', years: 2, lastUsed: '1 year ago' },
  { name: 'Git', proficiency: 95, category: 'tools', years: 6, lastUsed: 'Current' },
  { name: 'GraphQL', proficiency: 70, category: 'tools', years: 2, lastUsed: '6 months ago' },
];

const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Open Source Contributor',
    description: 'Published 15+ packages with 50k+ weekly downloads on npm',
    icon: GitBranch,
    iconColor: 'text-purple-600',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    date: '2024',
    type: 'recognition',
    link: 'https://github.com',
  },
  {
    id: '2',
    title: 'System Optimization',
    description: 'Reduced API latency by 40% through caching and query optimization',
    icon: Zap,
    iconColor: 'text-amber-600',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    date: '2023',
    type: 'milestone',
  },
  {
    id: '3',
    title: 'AWS Certified Solutions Architect',
    description: 'Professional level certification for designing distributed systems',
    icon: Award,
    iconColor: 'text-orange-600',
    bgColor: 'bg-orange-100 dark:bg-orange-900/30',
    date: '2023',
    type: 'certification',
  },
  {
    id: '4',
    title: 'Full-Stack E-commerce Platform',
    description: 'Built and deployed a complete platform handling 10k+ orders/month',
    icon: Code,
    iconColor: 'text-green-600',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    date: '2022',
    type: 'project',
    link: 'https://example.com',
  },
  {
    id: '5',
    title: 'Tech Talk: Modern React Patterns',
    description: 'Presented at React Conf 2024 on concurrent features and server components',
    icon: BookOpen,
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    date: '2024',
    type: 'recognition',
  },
  {
    id: '6',
    title: 'Mentored 20+ Junior Developers',
    description: 'Through coding bootcamps and 1-on-1 mentorship programs',
    icon: Target,
    iconColor: 'text-pink-600',
    bgColor: 'bg-pink-100 dark:bg-pink-900/30',
    date: '2022-2024',
    type: 'milestone',
  },
];

const experience: Experience[] = [
  {
    role: 'Senior Backend Engineer',
    company: 'Vercel',
    period: '2023 - Present',
    location: 'San Francisco, CA (Hybrid)',
    description: 'Leading the edge infrastructure team. Building next-generation serverless compute platform serving millions of requests per second.',
    skills: ['TypeScript', 'Go', 'Rust', 'Kubernetes', 'Edge Computing', 'WebAssembly'],
    achievements: ['Reduced cold start latency by 60%', 'Launched Edge Functions to GA', 'Mentored 5 engineers'],
    current: true,
  },
  {
    role: 'Backend Developer',
    company: 'Stripe',
    period: '2021 - 2023',
    location: 'San Francisco, CA',
    description: 'Built and maintained core payment processing APIs. Focused on reliability, scalability, and developer experience.',
    skills: ['Ruby', 'Go', 'PostgreSQL', 'Redis', 'gRPC', 'Kafka'],
    achievements: ['Improved API uptime to 99.99%', 'Reduced p99 latency by 35%', 'Led migration to Kubernetes'],
    current: false,
  },
  {
    role: 'Software Engineer',
    company: 'StartupXYZ',
    period: '2019 - 2021',
    location: 'Remote',
    description: 'Full-stack development for B2B SaaS product. End-to-end feature ownership from design to deployment.',
    skills: ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker'],
    achievements: ['Built real-time collaboration features', 'Scaled from 1k to 100k users', 'Implemented CI/CD pipeline'],
    current: false,
  },
];

const categoryColors = {
  frontend: 'from-blue-500 to-cyan-500',
  backend: 'from-green-500 to-emerald-500',
  devops: 'from-purple-500 to-violet-500',
  tools: 'from-amber-500 to-orange-500',
};

const categoryLabels = {
  frontend: 'Frontend',
  backend: 'Backend',
  devops: 'DevOps',
  tools: 'Tools',
};

export function Profile() {
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);
  const skillsRef = useRef<HTMLDivElement[]>([]);
  const achievementsRef = useRef<HTMLDivElement[]>([]);
  const experienceRef = useRef<HTMLDivElement[]>([]);
  const [animatedStats, setAnimatedStats] = useState<Record<string, number>>({});
  const [activeSkillCategory, setActiveSkillCategory] = useState<'all' | 'frontend' | 'backend' | 'devops' | 'tools'>('all');
  const [expandedExp, setExpandedExp] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' });
      gsap.from(statsRef.current.map(el => el), {
        opacity: 0, y: 40, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.2,
        scrollTrigger: { trigger: statsRef.current[0], start: 'top 85%' },
      });
      gsap.from(skillsRef.current.map(el => el), {
        opacity: 0, x: -30, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.3,
        scrollTrigger: { trigger: skillsRef.current[0], start: 'top 85%' },
      });
      gsap.from(achievementsRef.current.map(el => el), {
        opacity: 0, y: 30, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.4,
        scrollTrigger: { trigger: achievementsRef.current[0], start: 'top 85%' },
      });
      gsap.from(experienceRef.current.map(el => el), {
        opacity: 0, x: 30, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.5,
        scrollTrigger: { trigger: experienceRef.current[0], start: 'top 85%' },
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const statName = entry.target.getAttribute('data-stat');
          const targets: Record<string, number> = {
            'Years Experience': 6,
            'Projects Completed': 47,
            'Open Source Packages': 15,
            'Mentees': 22,
          };
          if (statName && targets[statName] && !animatedStats[statName]) {
            animateCounter(statName, targets[statName]);
          }
        }
      });
    }, { threshold: 0.5 });

    statsRef.current.forEach(el => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [animatedStats]);

  const animateCounter = (name: string, target: number) => {
    const duration = 1500;
    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setAnimatedStats(prev => ({ ...prev, [name]: current }));
      if (progress < 1) requestAnimationFrame(animate);
    };
    animate();
  };

  const filteredSkills = activeSkillCategory === 'all'
    ? skills
    : skills.filter(s => s.category === activeSkillCategory);

  const skillCategories = ['all', 'frontend', 'backend', 'devops', 'tools'] as const;

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
      >
        <div className="flex items-start md:items-center gap-6">
          <Avatar name="John Doe" size="xl" className="glass ring-4 ring-primary-500/20" />
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-surface-900 via-primary-600 to-primary-400 bg-clip-text text-transparent">
              John Doe
            </h1>
            <p className="text-surface-500 mt-1">Senior Backend Engineer • San Francisco, CA</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="success" className="glass">Available for hire</Badge>
              <Badge variant="info" className="glass">Full-time</Badge>
              <Badge variant="neutral" className="glass">6+ years exp.</Badge>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="glass" asChild>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <GitBranch className="w-4 h-4 mr-2" />
              GitHub
            </a>
          </Button>
          <Button variant="secondary" className="glass" asChild>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              LinkedIn
            </a>
          </Button>
          <Button className="btn-primary glass">
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" role="region" aria-label="Key Statistics">
        {[
          { name: 'Years Experience', icon: Calendar, color: 'from-primary-500 to-primary-700', suffix: '+' },
          { name: 'Projects Completed', icon: Code, color: 'from-blue-500 to-blue-700', suffix: '+' },
          { name: 'Open Source Packages', icon: GitBranch, color: 'from-purple-500 to-purple-700', suffix: '' },
          { name: 'Mentees', icon: Star, color: 'from-amber-500 to-amber-700', suffix: '+' },
        ].map((stat, index) => (
          <motion.div
            key={stat.name}
            ref={(el) => { statsRef.current[index] = el!; }}
            data-stat={stat.name}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            className="glass group p-6"
            whileHover={{ y: -4, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)' }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-surface-500">{stat.name}</p>
                <p className="text-3xl font-bold text-surface-900 dark:text-surface-100 mt-1">
                  {animatedStats[stat.name] !== undefined
                    ? `${animatedStats[stat.name]}${stat.suffix}`
                    : stat.name === 'Years Experience' ? '6+'
                    : stat.name === 'Projects Completed' ? '47+'
                    : stat.name === 'Open Source Packages' ? '15'
                    : '22+'}
                </p>
              </div>
              <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.color)}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Skills Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="glass"
      >
        <CardHeader className="p-6 border-b border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Technical Skills</CardTitle>
              <CardDescription>Proficiency levels across my technology stack</CardDescription>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {skillCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveSkillCategory(cat)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                    activeSkillCategory === cat
                      ? 'glass bg-gradient-to-r from-primary-500 to-primary-700 text-white shadow-lg'
                      : 'text-surface-600 dark:text-surface-400 hover:glass hover:text-surface-900 dark:hover:text-surface-100'
                  )}
                >
                  {cat === 'all' ? 'All Skills' : categoryLabels[cat]}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                ref={(el) => { skillsRef.current[index] = el!; }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="glass p-4 rounded-xl group hover:bg-white/10 dark:hover:bg-surface-800/50 transition-colors"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-surface-900 dark:text-surface-100 truncate pr-2">{skill.name}</span>
                      <span className={cn(
                        'px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap',
                        skill.proficiency >= 90 ? 'glass bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                        skill.proficiency >= 75 ? 'glass bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' :
                        skill.proficiency >= 60 ? 'glass bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' :
                        'glass bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                      )}>
                        {skill.proficiency}%
                      </span>
                    </div>
                    <div className="h-2 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.proficiency}%` }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.03, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(to right, var(--tw-gradient-from), var(--tw-gradient-to))` }}
                      />
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-xs text-surface-500">
                      <span className={cn('flex items-center gap-1 px-2 py-0.5 rounded-full', categoryColors[skill.category])}>
                        {categoryLabels[skill.category]}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {skill.years}yr
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="glass"
      >
        <CardHeader className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Achievements & Recognition</CardTitle>
              <CardDescription>Milestones, certifications, and notable projects</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                ref={(el) => { achievementsRef.current[index] = el!; }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.08 }}
                className="glass p-5 rounded-xl group hover:bg-white/10 dark:hover:bg-surface-800/50 transition-all"
                whileHover={{ y: -4, boxShadow: '0 15px 30px -10px rgba(0,0,0,0.1)' }}
              >
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-4', achievement.bgColor)}>
                  <achievement.icon className={cn('w-6 h-6', achievement.iconColor)} />
                </div>
                <p className="font-semibold text-surface-900 dark:text-surface-100 mb-1">{achievement.title}</p>
                <p className="text-sm text-surface-600 dark:text-surface-400 mb-3">{achievement.description}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="neutral" size="sm" className="glass capitalize">{achievement.type}</Badge>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-surface-500">{achievement.date}</span>
                    {achievement.link && (
                      <Button variant="ghost" size="sm" className="glass p-1" asChild>
                        <a href={achievement.link} target="_blank" rel="noreferrer">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </motion.div>

      {/* Experience Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="glass"
      >
        <CardHeader className="p-6 border-b border-white/10">
          <CardTitle>Experience</CardTitle>
          <CardDescription>Professional journey and key accomplishments</CardDescription>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-300" />
            {experience.map((exp, index) => (
              <motion.div
                key={exp.role}
                ref={(el) => { experienceRef.current[index] = el!; }}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div className="relative pl-14 pb-8 last:pb-0">
                  {/* Timeline dot */}
                  <div className={cn(
                    'absolute left-6 w-3 h-3 rounded-full border-4 border-white z-10 transition-all',
                    exp.current
                      ? 'bg-primary-500 ring-2 ring-primary-500/30 animate-pulse'
                      : 'bg-surface-300 dark:bg-surface-600'
                  )} />

                  <motion.div whileHover={{ x: 4 }} className="glass p-5 rounded-xl group hover:bg-white/10 dark:hover:bg-surface-800/50 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-lg font-semibold text-surface-900 dark:text-surface-100">{exp.role}</p>
                          {exp.current && (
                            <Badge variant="success" size="sm" className="glass">Current</Badge>
                          )}
                        </div>
                        <p className="text-primary-600 dark:text-primary-400 font-medium">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-surface-500">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                        <span className="hidden sm:inline">•</span>
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <p className="text-surface-600 dark:text-surface-400 mb-4">{exp.description}</p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {exp.skills.map((skill) => (
                        <Badge key={skill} variant="neutral" size="sm" className="glass">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Achievements */}
                    <AnimatePresence>
                      {expandedExp === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-2 pt-4 border-t border-white/10"
                        >
                          <p className="text-sm font-medium text-surface-700 dark:text-surface-300">Key Achievements:</p>
                          <ul className="space-y-1 pl-4">
                            {exp.achievements.map((ach, i) => (
                              <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + i * 0.05 }}
                                className="text-sm text-surface-600 dark:text-surface-400 list-disc"
                              >
                                {ach}
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      onClick={() => setExpandedExp(expandedExp === index ? null : index)}
                      className="flex items-center gap-1 text-sm text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      {expandedExp === index ? (
                        <>
                          <ChevronRight className="w-4 h-4 rotate-90" />
                          Show Less
                        </>
                      ) : (
                        <>
                          <ChevronRight className="w-4 h-4" />
                          Show More
                        </>
                      )}
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </motion.div>
    </div>
  );
}