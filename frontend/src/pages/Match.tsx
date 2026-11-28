import { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Textarea';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { MatchingResults } from '../components/skill/MatchingResults';
import { matchSkills } from '../api/client';
import type { MatchResponse, MatchRequest } from '../types/match';

const SAMPLE_RESUME = `John Doe
Software Engineer

SUMMARY
Experienced backend developer with 5+ years in Python, FastAPI, and PostgreSQL. Passionate about scalable systems and clean architecture.

SKILLS
• Python (3 years)
• JavaScript/TypeScript (2 years)
• React, Node.js, Express
• PostgreSQL, Redis
• Docker, Kubernetes
• AWS (EC2, S3, Lambda)
• Git, CI/CD (GitHub Actions)
• REST APIs, GraphQL
• Testing (pytest, Jest)

EXPERIENCE
• Developed REST APIs serving 1M+ daily requests
• Implemented caching strategies reducing latency by 40%
• Led migration to microservices architecture
• Mentored junior developers`;

const SAMPLE_JOB = `Senior Backend Developer
Tech Company

REQUIREMENTS
• 5+ years Python or Node.js experience
• Expertise in FastAPI, Django, or Flask
• Strong PostgreSQL knowledge and optimization
• Docker and Kubernetes experience preferred
• AWS or GCP cloud platform familiarity
• REST API design and GraphQL
• System architecture and database design
• Mentorship experience

NICE TO HAVE
• Go or Rust knowledge
• Machine learning basics
• Event-driven architecture
• Microservices experience`;

export function Match() {
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME);
  const [jobText, setJobText] = useState(SAMPLE_JOB);
  const [result, setResult] = useState<MatchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const extractSkills = (text: string): string[] => {
    const lines = text.split('\n');
    const skills: string[] = [];
    let inSkillsSection = false;

    for (const line of lines) {
      const trimmed = line.trim();
      if (/^(SKILLS|REQUIREMENTS|NICE TO HAVE|TECH STACK)/i.test(trimmed)) {
        inSkillsSection = true;
        continue;
      }
      if (inSkillsSection && /^[A-Z][A-Z\s]+$/.test(trimmed) && trimmed.length > 2) {
        inSkillsSection = false;
        continue;
      }
      if (inSkillsSection) {
        const items = trimmed.replace(/^[-•]\s*/, '').split(/[,;]/);
        for (const item of items) {
          const clean = item.trim();
          if (clean && clean.length > 1) {
            skills.push(clean);
          }
        }
      }
    }

    return [...new Set(skills)];
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const userSkills = extractSkills(resumeText);
      const jobSkills = extractSkills(jobText);

      const request: MatchRequest = {
        user_skills: userSkills,
        job_skills: jobSkills,
      };

      const response = await matchSkills(request);
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-surface-900 flex items-center gap-3">
            <Target className="w-8 h-8" />
            Skill Match
          </h1>
          <p className="text-surface-500 mt-1">
            Analyze how well your skills match job requirements
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => { setResumeText(SAMPLE_RESUME); setJobText(SAMPLE_JOB); setResult(null); setError(null); }}>
            Load Sample Data
          </Button>
          <Button onClick={handleAnalyze} disabled={loading} size="lg">
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Analyze Match
              </>
            )}
          </Button>
        </div>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700"
          role="alert"
        >
          {error}
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resume Input */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Your Resume</CardTitle>
                  <CardDescription>Copy or paste your resume content here</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume here..."
                className="min-h-[400px] font-mono text-sm"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Job Description Input */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Job Description</CardTitle>
                  <CardDescription>Copy or paste job description here</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                value={jobText}
                onChange={(e) => setJobText(e.target.value)}
                placeholder="Paste job description here..."
                className="min-h-[400px] font-mono text-sm"
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Results */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <MatchingResults data={result} />
        </motion.div>
      )}

      {/* Empty State */}
      {!result && !loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 text-primary-600 flex items-center justify-center">
            <Target className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold text-surface-900 mb-2">Analyze Your Job Fit</h3>
          <p className="text-surface-500 text-center max-w-md">
            Enter your resume and a job description above, then click analyze to get detailed skill matching insights.
          </p>
        </motion.div>
      )}
    </div>
  );
}