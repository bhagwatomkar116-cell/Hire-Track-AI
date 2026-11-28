import { motion } from 'framer-motion';
import { User, Mail, MapPin, Calendar, Briefcase, Building2, Award, TrendingUp, Edit2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

interface Skill {
  name: string;
  proficiency: number;
}

const skills: Skill[] = [
  { name: 'Python', proficiency: 90 },
  { name: 'JavaScript/TypeScript', proficiency: 85 },
  { name: 'React', proficiency: 85 },
  { name: 'FastAPI', proficiency: 80 },
  { name: 'PostgreSQL', proficiency: 75 },
  { name: 'Docker', proficiency: 70 },
  { name: 'AWS', proficiency: 65 },
  { name: 'Git', proficiency: 90 },
];

export function Profile() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-6 items-start md:items-center"
      >
        <Avatar name="John Doe" size="xl" />
        <div>
          <h1 className="text-2xl font-bold text-surface-900">John Doe</h1>
          <p className="text-surface-500 mt-1">Software Engineer • San Francisco, CA</p>
          <div className="flex flex-wrap gap-3 mt-3">
            <Badge variant="success" size="sm">Available for hire</Badge>
            <Badge variant="info" size="sm">Full-time</Badge>
            <Badge variant="neutral" size="sm">5+ years exp.</Badge>
          </div>
        </div>
        <div className="ml-auto">
          <Button>
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your basic details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <User className="w-5 h-5 text-surface-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-surface-500">Full Name</p>
                  <p className="text-surface-900">John Doe</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-surface-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-surface-500">Email</p>
                  <p className="text-surface-900">john@example.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-surface-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-surface-500">Location</p>
                  <p className="text-surface-900">San Francisco, CA</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Briefcase className="w-5 h-5 text-surface-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-surface-500">Current Role</p>
                  <p className="text-surface-900">Backend Developer</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Building2 className="w-5 h-5 text-surface-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-surface-500">Experience</p>
                  <p className="text-surface-900">5+ years</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Calendar className="w-5 h-5 text-surface-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-surface-500">Available Since</p>
                  <p className="text-surface-900">Jan 2021</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
              <CardDescription>Your technical expertise</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: '100%' }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-surface-900">{skill.name}</span>
                    <span className="text-sm text-surface-500">{skill.proficiency}%</span>
                  </div>
                  <div className="h-2 bg-surface-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.proficiency}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + index * 0.05 }}
                      className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-600"
                    />
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Achievements</CardTitle>
            <CardDescription>Recent recognition and milestones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-lg bg-surface-50">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-surface-900">Published on GitHub</p>
                  <p className="text-sm text-surface-500">Made meaningful contributions to open-source projects</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-lg bg-surface-50">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-surface-900">Improved Performance</p>
                  <p className="text-sm text-surface-500">Optimized system to 40% better efficiency</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}