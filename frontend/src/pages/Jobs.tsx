import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Filter, MapPin, Briefcase, Target, Calendar, ArrowRight, ExternalLink, Bookmark, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  matchScore?: number;
  postedDate: string;
  applyUrl: string;
  logo: string;
  description: string;
}

const sampleJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Backend Engineer',
    company: 'Vercel',
    location: 'San Francisco, CA',
    type: 'Full-time',
    matchScore: 94,
    postedDate: '2 days ago',
    applyUrl: 'https://vercel.com',
    logo: 'V',
    description: 'Build the next generation of web infrastructure. Work on edge computing, serverless functions, and developer tooling.',
  },
  {
    id: '2',
    title: 'Backend Developer',
    company: 'Stripe',
    location: 'Remote',
    type: 'Remote',
    matchScore: 87,
    postedDate: '1 day ago',
    applyUrl: 'https://stripe.com',
    logo: 'S',
    description: 'Build economic infrastructure for the internet. Work on payments, billing, and financial services at scale.',
  },
  {
    id: '3',
    title: 'Software Engineer (Python)',
    company: 'OpenAI',
    location: 'San Francisco, CA',
    type: 'Full-time',
    matchScore: 82,
    postedDate: '3 days ago',
    applyUrl: 'https://openai.com',
    logo: 'O',
    description: 'Build safe AGI that benefits all of humanity. Work on large-scale ML systems and infrastructure.',
  },
  {
    id: '4',
    title: 'Backend Engineer',
    company: 'Notion',
    location: 'San Francisco, CA',
    type: 'Full-time',
    matchScore: 78,
    postedDate: '5 days ago',
    applyUrl: 'https://notion.so',
    logo: 'N',
    description: 'Build the all-in-one workspace. Work on real-time collaboration, databases, and extensible platforms.',
  },
  {
    id: '5',
    title: 'Full Stack Developer',
    company: 'Linear',
    location: 'Remote',
    type: 'Remote',
    matchScore: 75,
    postedDate: '1 week ago',
    applyUrl: 'https://linear.app',
    logo: 'L',
    description: 'Build tools that developers love. Work on issue tracking, project management, and team workflows.',
  },
  {
    id: '6',
    title: 'Backend Developer',
    company: 'Datadog',
    location: 'New York, NY',
    type: 'Full-time',
    matchScore: 71,
    postedDate: '2 days ago',
    applyUrl: 'https://datadoghq.com',
    logo: 'D',
    description: 'Build monitoring and security platforms. Work on observability, log management, and APM at scale.',
  },
  {
    id: '7',
    title: 'Senior Platform Engineer',
    company: 'Anthropic',
    location: 'San Francisco, CA',
    type: 'Full-time',
    matchScore: 89,
    postedDate: '1 day ago',
    applyUrl: 'https://anthropic.com',
    logo: 'A',
    description: 'Build reliable AI systems. Work on constitutional AI, interpretability, and safety research.',
  },
  {
    id: '8',
    title: 'Backend Engineer',
    company: 'Figma',
    location: 'Remote',
    type: 'Remote',
    matchScore: 85,
    postedDate: '3 days ago',
    applyUrl: 'https://figma.com',
    logo: 'F',
    description: 'Build the future of collaborative design. Work on real-time multiplayer, graphics engine, and plugins.',
  },
];

const typeColors = {
  'Full-time': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  'Remote': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  'Contract': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  'Internship': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
};

export function Jobs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'saved' | 'remote' | 'featured'>('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const jobsRef = useRef<HTMLDivElement[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const filteredJobs = sampleJobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeFilter === 'saved') return matchesSearch && savedJobs.includes(job.id);
    if (activeFilter === 'remote') return matchesSearch && job.type === 'Remote';
    if (activeFilter === 'featured') return matchesSearch && (job.matchScore || 0) >= 85;
    return matchesSearch;
  });

  const toggleSaved = (jobId: string) => {
    setSavedJobs((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from(searchRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.1,
      });

      gsap.from(jobsRef.current.map(el => el), {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: jobsRef.current[0],
          start: 'top 85%',
        },
      });
    });

    return () => ctx.revert();
  }, [filteredJobs]);

  const getMatchColor = (score: number) => {
    if (score >= 85) return 'from-green-500 to-emerald-500';
    if (score >= 70) return 'from-blue-500 to-cyan-500';
    return 'from-amber-500 to-orange-500';
  };

  return (
    <div className="space-y-8">
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-surface-900 via-primary-600 to-primary-400 bg-clip-text text-transparent">
            Jobs
          </h1>
          <p className="text-surface-500 mt-1">Discover and apply to relevant positions</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="glass" onClick={() => setIsFilterOpen(!isFilterOpen)}>
            <Filter className="w-4 h-4 mr-2" />
            Filters
            <ChevronDown className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </motion.div>

      <motion.div
        ref={searchRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="glass p-4 rounded-2xl">
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-surface-400 w-5 h-5" />
            <Input
              placeholder="Search jobs by title, company, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 bg-white/5 dark:bg-surface-900/50 border-white/10 dark:border-white/5 focus:border-primary-500/50"
            />
          </div>
        </div>
      </motion.div>

      {/* Filter Dropdown */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass p-4 rounded-2xl absolute right-0 top-full mt-2 w-56 z-50 shadow-xl border border-white/10"
            role="menu"
          >
            <div className="space-y-1">
              {[
                { value: 'all', label: 'All Jobs' },
                { value: 'featured', label: 'Featured (85%+)' },
                { value: 'remote', label: 'Remote Only' },
                { value: 'saved', label: 'Saved Jobs' },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => { setActiveFilter(filter.value as any); setIsFilterOpen(false); }}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2',
                    activeFilter === filter.value
                      ? 'glass text-primary-700 dark:text-primary-300'
                      : 'text-surface-600 dark:text-surface-400 hover:glass hover:text-surface-900 dark:hover:text-surface-100'
                  )}
                  role="menuitem"
                >
                  {activeFilter === filter.value && <Target className="w-4 h-4" />}
                  {filter.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredJobs.map((job, index) => (
          <motion.div
            key={job.id}
            ref={(el) => { jobsRef.current[index] = el!; }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.08 }}
            className="relative"
          >
            <JobCard
              job={job}
              isSaved={savedJobs.includes(job.id)}
              onToggleSaved={() => toggleSaved(job.id)}
              getMatchColor={getMatchColor}
              index={index}
            />
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {filteredJobs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 mx-auto mb-4 text-surface-300 glass rounded-full flex items-center justify-center">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-semibold text-surface-900 mb-2">No jobs found</h3>
            <p className="text-surface-500">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onToggleSaved: () => void;
  getMatchColor: (score: number) => string;
  index: number;
}

function JobCard({ job, isSaved, onToggleSaved, getMatchColor, index }: JobCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className="glass group relative overflow-hidden"
      style={{
        transform: `perspective(1000px) rotateX(${-mousePos.y * 3}deg) rotateY(${mousePos.x * 3}deg)`,
        transition: 'transform 0.1s ease-out',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <Card variant="hover" className="h-full flex flex-col relative z-10 border border-white/10 dark:border-white/5">
        <CardContent className="p-6 flex-1 flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-xl">
                {job.logo}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-surface-900 group-hover:text-primary-600 transition-colors">{job.title}</h3>
                <p className="text-surface-600 text-sm">{job.company}</p>
              </div>
            </div>
            <motion.button
              onClick={onToggleSaved}
              whileTap={{ scale: 0.85 }}
              className="p-2 rounded-lg bg-white/10 dark:bg-surface-900/50 hover:bg-white/20 dark:hover:bg-surface-800/50 transition-colors"
              aria-label={isSaved ? 'Remove from saved' : 'Save job'}
            >
              {isSaved ? (
                <Bookmark className="w-5 h-5 fill-current text-red-500" />
              ) : (
                <Bookmark className="w-5 h-5 text-surface-500" />
              )}
            </motion.button>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-surface-500 mb-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {job.location}
            </span>
            <span className={cn('flex items-center gap-1 px-2 py-0.5 rounded-full', typeColors[job.type as keyof typeof typeColors] || 'bg-surface-100 text-surface-700')}>
              <Briefcase className="w-3.5 h-3.5" />
              {job.type}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {job.postedDate}
            </span>
          </div>

          <p className="text-sm text-surface-600 mb-4 line-clamp-2 flex-1">{job.description}</p>

          {job.matchScore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="mb-4"
            >
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="font-medium text-surface-700">Match Score</span>
                <Badge variant={job.matchScore >= 85 ? 'success' : job.matchScore >= 70 ? 'info' : 'warning'} size="sm" className="glass">
                  {job.matchScore > 90 && <Target className="w-3 h-3 mr-1" />}
                  {job.matchScore}%
                </Badge>
              </div>
              <div className="h-2 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${job.matchScore}%` }}
                  transition={{ duration: 1, delay: 0.3 + index * 0.05, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(to right, ${getMatchColor(job.matchScore).replace('from-', '').replace(' to-', ', ')})`,
                  }}
                />
              </div>
            </motion.div>
          )}

          <div className="mt-auto pt-4 flex gap-3">
            <Button variant="primary" className="flex-1 btn-primary" asChild>
              <a href={job.applyUrl} target="_blank" rel="noreferrer">
                <ArrowRight className="w-4 h-4 mr-2" />
                Apply Now
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild className="glass">
              <a href={job.applyUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}