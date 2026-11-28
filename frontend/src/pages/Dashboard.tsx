import { motion } from 'framer-motion';
import { Users, Briefcase, Target, ArrowUpRight, CheckCircle, AlertTriangle, FileText, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

const stats = [
  { name: 'Profile Views', value: '1,234', change: '+12%', trend: 'up', icon: Users, color: 'primary' },
  { name: 'Applications', value: '23', change: '+5', trend: 'up', icon: Briefcase, color: 'green' },
  { name: 'Match Score', value: '78%', change: '+3%', trend: 'up', icon: Target, color: 'purple' },
  { name: 'Interviews', value: '4', change: '+2', trend: 'up', icon: CheckCircle, color: 'blue' },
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

export function Dashboard() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Dashboard</h1>
          <p className="text-surface-500 mt-1">Welcome back, John! Here's your career overview.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">Download Report</Button>
          <Button>Update Profile</Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
          >
            <Card className="h-full">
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
                        <ArrowUpRight className="w-3 h-3" />
                        {stat.change}
                      </span>
                      <span className="text-xs text-surface-400">vs last month</span>
                    </div>
                  </div>
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', {
                    'bg-primary-100 text-primary-600': stat.color === 'primary',
                    'bg-green-100 text-green-600': stat.color === 'green',
                    'bg-purple-100 text-purple-600': stat.color === 'purple',
                    'bg-blue-100 text-blue-600': stat.color === 'blue',
                  })}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Button variant="ghost" size="sm">View All</Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-surface-200">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    className="px-6 py-4 hover:bg-surface-50 transition-colors flex items-center gap-4"
                  >
                    <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', {
                      'bg-primary-100 text-primary-600': activity.type === 'application',
                      'bg-green-100 text-green-600': activity.type === 'match' || activity.type === 'interview',
                      'bg-blue-100 text-blue-600': activity.type === 'profile',
                      'bg-red-100 text-red-600': activity.type === 'application' && activity.status === 'danger',
                    })}>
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
                    >
                      {activity.status}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => (
                <motion.button
                  key={action.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="w-full text-left p-4 rounded-lg bg-surface-50 hover:bg-surface-100 transition-colors flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <action.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-surface-900">{action.name}</p>
                    <p className="text-xs text-surface-500">{action.description}</p>
                  </div>
                </motion.button>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}