import { motion } from 'framer-motion';
import { Target, Check, X, Plus, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface MatchData {
  matched_skills: string[];
  missing_skills: string[];
  additional_skills: string[];
  match_percentage: number | null;
  total_job_skills: number;
  matched_count: number;
  insufficient_information: boolean;
}

interface MatchResultsProps {
  data: MatchData | null;
}

export function MatchingResults({ data }: MatchResultsProps) {
  if (!data) return null;

  if (data.insufficient_information) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-16"
      >
        <div className="w-20 h-20 mb-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
          <Target className="w-10 h-10" />
        </div>
        <h3 className="text-lg font-semibold text-surface-900 mb-2">Insufficient Information</h3>
        <p className="text-surface-500 text-center max-w-md">
          No recognized job requirements found in the job description. Please provide a clearer job description with specific skills and requirements.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Main Match Meter */}
      <Card className="bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
        <CardContent className="p-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={351.86}
                    initial={{ strokeDashoffset: 351.86 }}
                    animate={{ strokeDashoffset: 351.86 * (1 - (data.match_percentage || 0) / 100) }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0ea5e9" />
                      <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-surface-900">{Math.round(data.match_percentage || 0)}%</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-surface-900">Skill Coverage</h3>
                <p className="text-surface-500 text-sm mt-1">
                  {data.matched_count} of {data.total_job_skills} requirements matched
                </p>
                {data.match_percentage !== null && data.match_percentage >= 85 && (
                  <Badge variant="success" size="sm" className="mt-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Excellent Match!
                  </Badge>
                )}
                {data.match_percentage !== null && data.match_percentage >= 70 && data.match_percentage < 85 && (
                  <Badge variant="info" size="sm" className="mt-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Good Match
                  </Badge>
                )}
                {data.match_percentage !== null && data.match_percentage >= 50 && data.match_percentage < 70 && (
                  <Badge variant="warning" size="sm" className="mt-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Moderate Match
                  </Badge>
                )}
                {data.match_percentage !== null && data.match_percentage < 50 && (
                  <Badge variant="danger" size="sm" className="mt-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Low Match
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <div className="text-center p-4 rounded-lg bg-white/50">
                <p className="text-2xl font-bold text-green-600">{data.matched_count}</p>
                <p className="text-xs text-surface-500">Matched</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-white/50">
                <p className="text-2xl font-bold text-red-600">{data.missing_skills.length}</p>
                <p className="text-xs text-surface-500">Missing</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-white/50">
                <p className="text-2xl font-bold text-blue-600">{data.additional_skills.length}</p>
                <p className="text-xs text-surface-500">Additional</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills Lists */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Matched Skills */}
        <Card>
          <CardHeader className="border-b border-surface-200">
            <CardTitle className="flex items-center gap-2 text-green-700">
              <Check className="w-5 h-5" />
              Matched Skills
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {data.matched_skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {data.matched_skills.map((skill, index) => (
                  <Badge key={index} variant="success" size="sm" className="w-full">
                    <Check className="w-3 h-3 mr-1" />
                    {skill}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-surface-500 text-center py-4">No matched skills</p>
            )}
          </CardContent>
        </Card>

        {/* Missing Skills */}
        <Card>
          <CardHeader className="border-b border-surface-200">
            <CardTitle className="flex items-center gap-2 text-red-700">
              <X className="w-5 h-5" />
              Missing Skills
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {data.missing_skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {data.missing_skills.map((skill, index) => (
                  <Badge key={index} variant="danger" size="sm" className="w-full">
                    <X className="w-3 h-3 mr-1" />
                    {skill}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-surface-500 text-center py-4">All requirements met!</p>
            )}
          </CardContent>
        </Card>

        {/* Additional Skills */}
        <Card>
          <CardHeader className="border-b border-surface-200">
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Plus className="w-5 h-5" />
              Additional Skills
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-2">
              {data.additional_skills.map((skill, index) => (
                <Badge key={index} variant="info" size="sm" className="w-full">
                  <Plus className="w-3 h-3 mr-1" />
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}