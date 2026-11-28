import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Briefcase, Target, ArrowUpRight, CheckCircle, AlertTriangle, FileText, LayoutDashboard, BarChart3 } from 'lucide-react';
import { CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  name: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ComponentType<{ className?: string }>;
  color: 'primary' | 'green' | 'purple' | 'blue';
  targetValue: number;
}

const stats: Stat[] = [
  { name: 'Profile Views', value: '1,234', change: '+12%', trend: 'up', icon: Users, color: 'primary', targetValue: 1234 },
  { name: 'Applications', value: '23', change: '+5', trend: 'up', icon: Briefcase, color: 'green', targetValue: 23 },
  { name: 'Match Score', value: '78%', change: '+3%', trend: 'up', icon: Target, color: 'purple', targetValue: 78 },
  { name: 'Interviews', value: '4', change: '+2', trend: 'up', icon: CheckCircle, color: 'blue', targetValue: 4 },
];

const recentActivity = [
  { type: 'application', title: 'Applied to Senior Frontend Engineer at Vercel', time: '2 hours ago', status: 'pending' },
  { type: 'match', title: 'New match: 92% with Stripe Backend Role', time: '5 hours ago', status: 'success' },
  { type: 'profile', title: 'Profile viewed by recruiter at Anthropic', time: '1 day ago', status: 'info' },
  { type: 'interview', title: 'Interview scheduled with Notion', time: '2 days ago', status: 'success' },
  { type: 'application', title: 'Application rejected by Linear', time: '3 days ago', status: 'danger' },
];

const quickActions = [
  { name: 'Update Resume', href: '/resume', icon: FileText, description: 'Keep your resume current' },
  { name: 'Find Jobs', href: '/jobs', icon: Briefcase, description: 'Browse new opportunities' },
  { name: 'Analyze Match', href: '/match', icon: Target, description: 'Check job fit instantly' },
  { name: 'View Analytics', href: '/analytics', icon: BarChart3, description: 'Track your progress' },
];

const iconColorClasses = {
  primary: 'bg-gradient-to-br from-primary-500 to-primary-700',
  green: 'bg-gradient-to-br from-green-500 to-green-700',
  purple: 'bg-gradient-to-br from-purple-500 to-purple-700',
  blue: 'bg-gradient-to-br from-blue-500 to-blue-700',
};

const activityIconColors = {
  application: 'bg-primary-100 text-primary-600',
  match: 'bg-green-100 text-green-600',
  interview: 'bg-green-100 text-green-600',
  profile: 'bg-blue-100 text-blue-600',
  danger: 'bg-red-100 text-red-600',
};

export function Dashboard() {
  const statsRef = useRef<HTMLDivElement[]>([]);
  const activityRef = useRef<HTMLDivElement[]>([]);
  const actionsRef = useRef<HTMLDivElement[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);
  const [animatedStats, setAnimatedStats] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!headerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from(statsRef.current.map(el => el), {
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: statsRef.current[0],
          start: 'top 85%',
        },
      });

      gsap.from(activityRef.current.map(el => el), {
        opacity: 0,
        x: -30,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.4,
        scrollTrigger: {
          trigger: activityRef.current[0],
          start: 'top 85%',
        },
      });

      gsap.from(actionsRef.current.map(el => el), {
        opacity: 0,
        x: 30,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.5,
        scrollTrigger: {
          trigger: actionsRef.current[0],
          start: 'top 85%',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const statName = getStatName(entry.target);
          if (statName) {
            const stat = stats.find(s => s.name === statName);
            if (stat && !animatedStats[statName]) {
              animateCounter(statName, stat.targetValue);
            }
          }
        }
      });
    }, { threshold: 0.5 });

    statsRef.current.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [animatedStats]);

  const animateCounter = (name: string, target: number) => {
    const duration = 1500;
    const start = Date.now();
    const startValue = 0;

    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (target - startValue) * eased);

      setAnimatedStats(prev => ({ ...prev, [name]: current }));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  };

  // Helper to safely get data-stat attribute
  const getStatName = (target: EventTarget | null): string | null => {
    if (target instanceof HTMLElement) {
      return target.getAttribute('data-stat');
    }
    return null;
  };

  const formatValue = (name: string, value: number) => {
    const stat = stats.find(s => s.name === name);
    if (!stat) return value.toString();
    if (stat.name === 'Match Score') return `${value}%`;
    if (stat.name === 'Profile Views') return value.toLocaleString();
    return value.toString();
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
            Dashboard
          </h1>
          <p className="text-surface-500 mt-1">Welcome back, John! Here's your career overview.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="glass">
            <LayoutDashboard className="w-4 h-4 mr-2" />
            Download Report
          </Button>
          <Button className="btn-primary">
            Update Profile
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="region" aria-label="Statistics">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            ref={(el) => { statsRef.current[index] = el!; }}
            data-stat={stat.name}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            className="glass group"
            whileHover={{ y: -4, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)' }}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-surface-500">{stat.name}</p>
                  <p className="text-3xl font-bold text-surface-900 mt-1">
                    {animatedStats[stat.name] !== undefined
                      ? formatValue(stat.name, animatedStats[stat.name])
                      : stat.value}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={cn(
                      'text-sm font-medium flex items-center gap-1',
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    )}>
                      <ArrowUpRight className="w-3 h-3" />
                      {stat.change}
                    </span>
                    <span className="text-xs text-surface-400">vs last month</span>
                  </div>
                </div>
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', iconColorClasses[stat.color])}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-2"
        >
          <div className="glass">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-surface-900">Recent Activity</h2>
              <Button variant="ghost" size="sm" className="glass">View All</Button>
            </div>
            <div className="divide-y divide-white/10">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  ref={(el) => { activityRef.current[index] = el!; }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.08 }}
                  className="px-6 py-4 hover:bg-white/5 transition-colors flex items-center gap-4 group"
                  whileHover={{ x: 4 }}
                >
                  <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                    activity.type === 'application' && activity.status !== 'danger'
                      ? activityIconColors.application
                      : activity.type === 'match' || activity.type === 'interview'
                        ? activityIconColors.match
                        : activity.type === 'profile'
                          ? activityIconColors.profile
                          : activityIconColors.danger
                  )}>
                    {activity.type === 'match' && <Target className="w-5 h-5" />}
                    {activity.type === 'interview' && <CheckCircle className="w-5 h-5" />}
                    {activity.type === 'profile' && <Users className="w-5 h-5" />}
                    {activity.type === 'application' && activity.status !== 'danger' && <Briefcase className="w-5 h-5" />}
                    {activity.type === 'application' && activity.status === 'danger' && <AlertTriangle className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-surface-900 truncate">{activity.title}</p>
                    <p className="text-xs text-surface-500 mt-0.5">{activity.time}</p>
                  </div>
                  <Badge
                    variant={
                      activity.status === 'success' ? 'success' :
                      activity.status === 'danger' ? 'danger' :
                      activity.status === 'pending' ? 'warning' : 'info'
                    }
                    size="sm"
                    className="glass"
                  >
                    {activity.status}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="glass">
            <div className="p-6 border-b border-white/10">
              <h2 className="text-xl font-semibold text-surface-900">Quick Actions</h2>
            </div>
            <div className="p-2 space-y-2">
              {quickActions.map((action, index) => (
                <motion.div
                  key={action.name}
                  ref={(el) => { actionsRef.current[index] = el!; }}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.08 }}
                  className="w-full"
                >
                  <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-left p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-3 group cursor-pointer"
                    onClick={() => window.location.href = action.href}
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                      <action.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-surface-900">{action.name}</p>
                      <p className="text-xs text-surface-500">{action.description}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}