import { motion } from 'framer-motion';
import { BarChart3, Target, Clock, CheckCircle, TrendingUp, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

export function Analytics() {
  const stats = [
    {
      name: 'Profile Views',
      value: '1,234',
      change: '+12%',
      trend: 'up',
      icon: BarChart3,
      color: 'blue',
    },
    {
      name: 'Applications',
      value: '23',
      change: '+5',
      trend: 'up',
      icon: Briefcase,
      color: 'green',
    },
    {
      name: 'Interviews',
      value: '4',
      change: '+2',
      trend: 'up',
      icon: CheckCircle,
      color: 'purple',
    },
    {
      name: 'Response Rate',
      value: '78%',
      change: '-3%',
      trend: 'down',
      icon: Clock,
      color: 'amber',
    },
  ];

  const recentMatches = [
    { role: 'Senior Backend Engineer', company: 'Vercel', match: 94, status: 'applied' },
    { role: 'Backend Developer', company: 'Stripe', match: 87, status: 'screening' },
    { role: 'Software Engineer (Python)', company: 'OpenAI', match: 82, status: 'interview' },
    { role: 'Backend Engineer', company: 'Notion', match: 78, status: 'applied' },
    { role: 'Full Stack Developer', company: 'Linear', match: 75, status: 'applied' },
  ];

  const skillsPerformance = [
    { name: 'Python', performance: 92, trend: 'up' },
    { name: 'TypeScript', performance: 88, trend: 'up' },
    { name: 'React', performance: 85, trend: 'up' },
    { name: 'PostgreSQL', performance: 80, trend: 'stable' },
    { name: 'FastAPI', performance: 78, trend: 'up' },
    { name: 'Docker', performance: 72, trend: 'down' },
  ];

  function getStatusBadge(status: string) {
    const variants = {
      applied: 'bg-blue-100 text-blue-800',
      screening: 'bg-amber-100 text-amber-800',
      interview: 'bg-purple-100 text-purple-800',
      offer: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
    return <Badge variant="neutral" size="sm" className={cn(variants[status as keyof typeof variants], status === status && 'bg-blue-100 text-blue-800')}>{status}</Badge>;
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Analytics</h1>
          <p className="text-surface-500 mt-1">Track your job search performance and insights</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">Export Report</Button>
          <Button>Last 30 Days</Button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-surface-500">{stat.name}</p>
                    <p className="text-3xl font-bold text-surface-900 mt-1">{stat.value}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={cn(
                        'text-sm font-medium flex items-center gap-1',
                        stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      )}>
                        <TrendingUp className={cn('w-3 h-3', stat.trend === 'up' ? 'text-green-600' : 'text-red-600')} />
                        {stat.change}
                      </span>
                      <span className="text-xs text-surface-400">vs last month</span>
                    </div>
                  </div>
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', {
                    'bg-blue-100 text-blue-600': stat.color === 'blue',
                    'bg-green-100 text-green-600': stat.color === 'green',
                    'bg-purple-100 text-purple-600': stat.color === 'purple',
                    'bg-amber-100 text-amber-600': stat.color === 'amber',
                  })}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Recent Matches */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Application Activity</CardTitle>
            <CardDescription>Track your applications and interview stages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-surface-200">
                    <th className="text-left font-medium text-surface-500 py-3 px-4">Role</th>
                    <th className="text-left font-medium text-surface-500 py-3 px-4">Company</th>
                    <th className="text-left font-medium text-surface-500 py-3 px-4">Match Score</th>
                    <th className="text-left font-medium text-surface-500 py-3 px-4">Status</th>
                    <th className="text-left font-medium text-surface-500 py-3 px-4">Last Update</th>
                  </tr>
                </thead>
                <tbody>
                  {recentMatches.map((match, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                      className="border-b border-surface-100 hover:bg-surface-50 transition-colors"
                    >
                      <td className="py-3 px-4 font-medium text-surface-900">{match.role}</td>
                      <td className="py-3 px-4 text-surface-600">{match.company}</td>
                      <td className="py-3 px-4">
                        <Badge variant={match.match >= 85 ? 'success' : match.match >= 70 ? 'info' : 'warning'} size="sm">
                          {match.match}%
                        </Badge>
                      </td>
                      <td className="py-3 px-4">{getStatusBadge(match.status)}</td>
                      <td className="py-3 px-4 text-surface-500">2 days ago</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Skills Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Your Skills Performance</CardTitle>
            <CardDescription>How well your skills are matching with job requirements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {skillsPerformance.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: '100%' }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-surface-400" />
                      <span className="font-medium text-surface-900">{skill.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-surface-700">{skill.performance}%</span>
                      <div className="flex items-center gap-1 text-xs">
                        <TrendingUp className={cn('w-3 h-3', skill.trend === 'up' ? 'text-green-500' : skill.trend === 'stable' ? 'text-amber-500' : 'text-red-500')} />
                        <span className={cn('font-medium', skill.trend === 'up' ? 'text-green-600' : skill.trend === 'stable' ? 'text-amber-600' : 'text-red-600')}>
                          {skill.trend}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="h-3 bg-surface-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.performance}%` }}
                      transition={{ duration: 0.8, delay: 0.4 + index * 0.05 }}
                      className={cn('h-full rounded-full', {
                        'bg-gradient-to-r from-green-500 to-green-600': skill.performance >= 85,
                        'bg-gradient-to-r from-blue-500 to-blue-600': skill.performance >= 70 && skill.performance < 85,
                        'bg-gradient-to-r from-amber-500 to-amber-600': skill.performance >= 50 && skill.performance < 70,
                        'bg-gradient-to-r from-red-500 to-red-600': skill.performance < 50,
                      })}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}