import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Briefcase, Target, Calendar, ArrowRight, ExternalLink, Bookmark } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  matchScore?: number;
  postedDate: string;
  applyUrl: string;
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
  },
];

export function Jobs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [applyFilter] = useState<'all' | 'saved'>('all');

  const filteredJobs = sampleJobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = applyFilter === 'all' || (applyFilter === 'saved' && savedJobs.includes(job.id));
    return matchesSearch && matchesFilter;
  });

  const toggleSaved = (jobId: string) => {
    setSavedJobs((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Jobs</h1>
          <p className="text-surface-500 mt-1">Discover and apply to relevant positions</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-surface-400 w-5 h-5" />
              <Input
                placeholder="Search jobs by title or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredJobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.05 }}
          >
            <Card variant="hover" className="h-full flex flex-col">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-surface-900">{job.title}</h3>
                    <p className="text-surface-600 mt-1">{job.company}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleSaved(job.id)}
                    className="text-surface-500 hover:text-red-600 hover:bg-red-50"
                  >
                    {savedJobs.includes(job.id) ? (
                      <Bookmark className="w-5 h-5 fill-current" />
                    ) : (
                      <Bookmark className="w-5 h-5" />
                    )}
                  </Button>
                </div>

                <div className="flex items-center gap-4 text-sm text-surface-500 mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    {job.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {job.postedDate}
                  </span>
                </div>

                {job.matchScore && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-medium text-surface-700">Match Score</span>
                      <Badge variant={job.matchScore >= 85 ? 'success' : job.matchScore >= 70 ? 'info' : 'warning'} size="sm">
                        {job.matchScore > 90 && <Target className="w-3 h-3 mr-1" />}
                        {job.matchScore}%
                      </Badge>
                    </div>
                    <div className="h-2 bg-surface-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${job.matchScore}%` }}
                        transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
                        className={cn('h-full rounded-full', {
                          'bg-green-500': job.matchScore >= 85,
                          'bg-blue-500': job.matchScore >= 70,
                          'bg-amber-500': job.matchScore > 0,
                        })}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-auto pt-4 flex gap-3">
                  <Button variant="primary" className="flex-1" asChild>
                    <a href={job.applyUrl} target="_blank" rel="noreferrer">
                      <ArrowRight className="w-4 h-4 mr-2" />
                      Apply
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <a href={job.applyUrl} target="_blank" rel="noreferrer">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {filteredJobs.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="w-16 h-16 mx-auto mb-4 text-surface-300">
            <Search className="w-16 h-16" />
          </div>
          <h3 className="text-lg font-semibold text-surface-900 mb-2">No jobs found</h3>
          <p className="text-surface-500">Try adjusting your search or filters</p>
        </motion.div>
      )}
    </div>
  );
}