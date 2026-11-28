import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Users, Target, FileText, ArrowUpRight, Clock, Award, Filter, Download, Calendar, ChevronDown, AlertTriangle } from 'lucide-react';
import { CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface Metric {
  name: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  targetValue: number;
  suffix: string;
}

interface ChartData {
  name: string;
  value: number;
  fill: string;
}

interface SkillPerformance {
  skill: string;
  matchRate: number;
  applications: number;
  interviews: number;
  trend: 'up' | 'down' | 'stable';
}

const metrics: Metric[] = [
  { name: 'Profile Views', value: '2,847', change: '+23%', trend: 'up', icon: Users, color: 'from-primary-500 to-primary-700', targetValue: 2847, suffix: '' },
  { name: 'Applications Sent', value: '34', change: '+12', trend: 'up', icon: FileText, color: 'from-blue-500 to-blue-700', targetValue: 34, suffix: '' },
  { name: 'Avg Match Score', value: '82%', change: '+5%', trend: 'up', icon: Target, color: 'from-green-500 to-emerald-500', targetValue: 82, suffix: '%' },
  { name: 'Interviews', value: '7', change: '+3', trend: 'up', icon: Award, color: 'from-purple-500 to-violet-500', targetValue: 7, suffix: '' },
];

const weeklyData: ChartData[] = [
  { name: 'Mon', value: 45, fill: 'url(#gradient-primary)' },
  { name: 'Tue', value: 52, fill: 'url(#gradient-primary)' },
  { name: 'Wed', value: 38, fill: 'url(#gradient-primary)' },
  { name: 'Thu', value: 61, fill: 'url(#gradient-primary)' },
  { name: 'Fri', value: 55, fill: 'url(#gradient-primary)' },
  { name: 'Sat', value: 32, fill: 'url(#gradient-primary)' },
  { name: 'Sun', value: 28, fill: 'url(#gradient-primary)' },
];

const matchScoreData: ChartData[] = [
  { name: 'Week 1', value: 65, fill: 'url(#gradient-green)' },
  { name: 'Week 2', value: 72, fill: 'url(#gradient-green)' },
  { name: 'Week 3', value: 68, fill: 'url(#gradient-green)' },
  { name: 'Week 4', value: 78, fill: 'url(#gradient-green)' },
  { name: 'Week 5', value: 82, fill: 'url(#gradient-green)' },
  { name: 'Week 6', value: 85, fill: 'url(#gradient-green)' },
];

const skillPerformance: SkillPerformance[] = [
  { skill: 'React', matchRate: 94, applications: 12, interviews: 4, trend: 'up' },
  { skill: 'TypeScript', matchRate: 89, applications: 10, interviews: 3, trend: 'up' },
  { skill: 'Node.js', matchRate: 82, applications: 8, interviews: 2, trend: 'stable' },
  { skill: 'PostgreSQL', matchRate: 76, applications: 7, interviews: 1, trend: 'up' },
  { skill: 'Docker', matchRate: 71, applications: 6, interviews: 2, trend: 'down' },
  { skill: 'AWS', matchRate: 65, applications: 5, interviews: 1, trend: 'up' },
  { skill: 'GraphQL', matchRate: 58, applications: 4, interviews: 0, trend: 'stable' },
  { skill: 'Kubernetes', matchRate: 42, applications: 3, interviews: 0, trend: 'down' },
];

const recentMatches = [
  { company: 'Vercel', role: 'Senior Backend Engineer', matchScore: 94, date: '2 days ago', status: 'applied' },
  { company: 'Stripe', role: 'Backend Developer', matchScore: 87, date: '1 day ago', status: 'interview' },
  { company: 'OpenAI', role: 'Software Engineer', matchScore: 82, date: '3 days ago', status: 'pending' },
  { company: 'Notion', role: 'Backend Engineer', matchScore: 78, date: '5 days ago', status: 'rejected' },
  { company: 'Linear', role: 'Full Stack Developer', matchScore: 75, date: '1 week ago', status: 'applied' },
  { company: 'Datadog', role: 'Backend Developer', matchScore: 71, date: '2 days ago', status: 'pending' },
];

export function Analytics() {
  const metricsRef = useRef<HTMLDivElement[]>([]);
  const chartsRef = useRef<HTMLDivElement[]>([]);
  const skillsRef = useRef<HTMLDivElement[]>([]);
  const matchesRef = useRef<HTMLDivElement[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);
  const [animatedMetrics, setAnimatedMetrics] = useState<Record<string, number>>({});
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' });
      gsap.from(metricsRef.current.map(el => el), {
        opacity: 0, y: 40, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.2,
        scrollTrigger: { trigger: metricsRef.current[0], start: 'top 85%' },
      });
      gsap.from(chartsRef.current.map(el => el), {
        opacity: 0, y: 40, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.3,
        scrollTrigger: { trigger: chartsRef.current[0], start: 'top 85%' },
      });
      gsap.from(skillsRef.current.map(el => el), {
        opacity: 0, x: -30, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.4,
        scrollTrigger: { trigger: skillsRef.current[0], start: 'top 85%' },
      });
      gsap.from(matchesRef.current.map(el => el), {
        opacity: 0, x: 30, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.5,
        scrollTrigger: { trigger: matchesRef.current[0], start: 'top 85%' },
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const metricName = getMetricName(entry.target);
          if (metricName) {
            const metric = metrics.find(m => m.name === metricName);
            if (metric && !animatedMetrics[metricName]) {
              animateCounter(metricName, metric.targetValue);
            }
          }
        }
      });
    }, { threshold: 0.5 });

    metricsRef.current.forEach(el => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [animatedMetrics]);

  const animateCounter = (name: string, target: number) => {
    const duration = 1500;
    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setAnimatedMetrics(prev => ({ ...prev, [name]: current }));
      if (progress < 1) requestAnimationFrame(animate);
    };
    animate();
  };

  // Helper to safely get data-metric attribute
  const getMetricName = (target: EventTarget | null): string | null => {
    if (target instanceof HTMLElement) {
      return target.getAttribute('data-metric');
    }
    return null;
  };

  const formatValue = (name: string, value: number) => {
    const metric = metrics.find(m => m.name === name);
    if (!metric) return value.toString();
    if (metric.name === 'Profile Views') return value.toLocaleString();
    if (metric.name === 'Avg Match Score') return `${value}%`;
    return value.toString();
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'interview': return 'success';
      case 'applied': return 'info';
      case 'pending': return 'warning';
      case 'rejected': return 'danger';
      default: return 'info';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'interview': return <Award className="w-4 h-4" />;
      case 'applied': return <FileText className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <AlertTriangle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const timeRanges = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
  ];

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
            Analytics
          </h1>
          <p className="text-surface-500 mt-1">Track your job search performance and progress</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="glass" onClick={() => setIsFilterOpen(!isFilterOpen)}>
            <Filter className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">{timeRanges.find(t => t.value === timeRange)?.label}</span>
            <ChevronDown className="w-4 h-4 ml-1" />
          </Button>
          <Button variant="ghost" className="glass">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </motion.div>

      {/* Time Range Dropdown */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass p-2 rounded-xl absolute right-0 top-full mt-2 w-48 z-50 shadow-xl border border-white/10"
            role="menu"
          >
            <div className="space-y-1">
              {timeRanges.map((range) => (
                <button
                  key={range.value}
                  onClick={() => { setTimeRange(range.value as typeof timeRange); setIsFilterOpen(false); }}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2',
                    timeRange === range.value
                      ? 'glass text-primary-700 dark:text-primary-300'
                      : 'text-surface-600 dark:text-surface-400 hover:glass hover:text-surface-900 dark:hover:text-surface-100'
                  )}
                  role="menuitem"
                >
                  {timeRange === range.value && <Calendar className="w-4 h-4" />}
                  {range.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="region" aria-label="Key Metrics">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.name}
            ref={(el) => { metricsRef.current[index] = el!; }}
            data-metric={metric.name}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            className="glass group"
            whileHover={{ y: -4, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)' }}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-surface-500">{metric.name}</p>
                  <p className="text-3xl font-bold text-surface-900 dark:text-surface-100 mt-1">
                    {animatedMetrics[metric.name] !== undefined
                      ? formatValue(metric.name, animatedMetrics[metric.name])
                      : metric.value}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={cn(
                      'text-sm font-medium flex items-center gap-1',
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    )}>
                      <ArrowUpRight className="w-3 h-3" />
                      {metric.change}
                    </span>
                    <span className="text-xs text-surface-400">vs last period</span>
                  </div>
                </div>
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', metric.color)}>
                  <metric.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Views Chart */}
        <motion.div
          ref={(el) => { chartsRef.current[0] = el!; }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass"
        >
          <CardHeader className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Profile Views</CardTitle>
                <p className="text-sm text-surface-500">Weekly profile views over time</p>
              </div>
              <Badge variant="info" className="glass">+23% vs last month</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 pt-0 h-80">
            <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Profile views line chart">
              <defs>
                <linearGradient id="gradient-primary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="gradient-stroke" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" />
                  <stop offset="100%" stopColor="#0d9488" />
                </linearGradient>
              </defs>
              <rect x="50" y="20" width="330" height="250" fill="url(#gradient-primary)" />
              <path
                d={weeklyData.map((d, i) => {
                  const x = 65 + i * 47;
                  const y = 250 - (d.value / 65) * 220;
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}
                stroke="url(#gradient-stroke)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {weeklyData.map((d, i) => (
                <circle
                  key={d.name}
                  cx={65 + i * 47}
                  cy={250 - (d.value / 65) * 220}
                  r="5"
                  fill="#14b8a6"
                  stroke="white"
                  strokeWidth="2"
                />
              ))}
              <g fontSize="11" fill="#64748b" textAnchor="middle">
                {weeklyData.map((d, i) => (
                  <text key={d.name} x={65 + i * 47} y={280}>{d.name}</text>
                ))}
              </g>
            </svg>
          </CardContent>
        </motion.div>

        {/* Match Score Trend */}
        <motion.div
          ref={(el) => { chartsRef.current[1] = el!; }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass"
        >
          <CardHeader className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Match Score Trend</CardTitle>
                <p className="text-sm text-surface-500">Average match score over 6 weeks</p>
              </div>
              <Badge variant="success" className="glass">+17% improvement</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 pt-0 h-80">
            <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Match score trend line chart">
              <defs>
                <linearGradient id="gradient-green" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="gradient-green-stroke" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" />
                  <stop offset="100%" stopColor="#16a34a" />
                </linearGradient>
              </defs>
              <rect x="50" y="20" width="330" height="250" fill="url(#gradient-green)" />
              <path
                d={matchScoreData.map((d, i) => {
                  const x = 65 + i * 54;
                  const y = 250 - ((d.value - 55) / 35) * 220;
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}
                stroke="url(#gradient-green-stroke)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {matchScoreData.map((d, i) => (
                <circle
                  key={d.name}
                  cx={65 + i * 54}
                  cy={250 - ((d.value - 55) / 35) * 220}
                  r="5"
                  fill="#22c55e"
                  stroke="white"
                  strokeWidth="2"
                />
              ))}
              <g fontSize="11" fill="#64748b" textAnchor="middle">
                {matchScoreData.map((d, i) => (
                  <text key={d.name} x={65 + i * 54} y={280}>{d.name}</text>
                ))}
              </g>
            </svg>
          </CardContent>
        </motion.div>
      </div>

      {/* Skill Performance & Recent Matches */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Skill Performance */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="lg:col-span-2 glass"
        >
          <CardHeader className="p-6 border-b border-white/10">
            <CardTitle>Skill Performance</CardTitle>
            <p className="text-sm text-surface-500 mt-1">How your skills perform in job matches</p>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <div className="space-y-4">
              {skillPerformance.map((skill, index) => (
                <motion.div
                  key={skill.skill}
                  ref={(el) => { skillsRef.current[index] = el!; }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.08 }}
                  className="glass p-4 rounded-xl group hover:bg-white/10 transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-surface-900 dark:text-surface-100 truncate pr-2">{skill.skill}</p>
                        <span className={cn(
                          'px-2 py-0.5 rounded-full text-xs font-medium',
                          skill.matchRate >= 80 ? 'glass bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                          skill.matchRate >= 60 ? 'glass bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' :
                          skill.matchRate >= 40 ? 'glass bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' :
                          'glass bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                        )}>
                          {skill.matchRate}% match
                        </span>
                      </div>
                      <div className="h-2 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden mt-1">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.matchRate}%` }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.05, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-700"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-surface-500 hidden sm:flex">
                      <span className="flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5" />
                        {skill.applications}
                      </span>
                      <span className="flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        {skill.interviews}
                      </span>
                      <span className={cn(
                        'flex items-center gap-1',
                        skill.trend === 'up' && 'text-green-600',
                        skill.trend === 'down' && 'text-red-600',
                        skill.trend === 'stable' && 'text-surface-500'
                      )}>
                        <TrendingUp className={cn('w-3.5 h-3.5', skill.trend === 'down' && 'rotate-180', skill.trend === 'stable' && 'hidden')} />
                        {skill.trend === 'stable' && <span className="w-3.5 h-3.5" />}
                        {skill.trend}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </motion.div>

        {/* Recent Matches */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass"
        >
          <CardHeader className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <CardTitle>Recent Matches</CardTitle>
              <Button variant="ghost" size="sm" className="glass">View All</Button>
            </div>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <div className="space-y-3">
              {recentMatches.map((match, index) => (
                <motion.div
                  key={match.company}
                  ref={(el) => { matchesRef.current[index] = el!; }}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.08 }}
                  className="glass p-4 rounded-xl group hover:bg-white/10 transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-surface-900 dark:text-surface-100 truncate">{match.company}</p>
                        <Badge variant={match.matchScore >= 85 ? 'success' : match.matchScore >= 70 ? 'info' : 'warning'} size="sm" className="glass">
                          {match.matchScore}%
                        </Badge>
                      </div>
                      <p className="text-sm text-surface-600 dark:text-surface-400 truncate">{match.role}</p>
                      <p className="text-xs text-surface-400 mt-1">{match.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(match.status)}
                      <span className={cn(
                        'px-2 py-1 rounded-full text-xs font-medium capitalize',
                        getStatusVariant(match.status) === 'success' && 'glass bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300',
                        getStatusVariant(match.status) === 'info' && 'glass bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
                        getStatusVariant(match.status) === 'warning' && 'glass bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
                        getStatusVariant(match.status) === 'danger' && 'glass bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300',
                      )}>
                        {match.status}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </motion.div>
      </div>
    </div>
  );
}