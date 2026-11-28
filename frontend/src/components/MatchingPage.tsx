import { useState } from 'react';
import { matchSkills } from '../api/client';
import { SkillCoverage } from './SkillCoverage';
import { SkillsList } from './SkillsList';
import type { MatchResponse, MatchRequest } from '../types/match';
import { motion } from 'framer-motion';
import { Target, Sparkles, RotateCcw } from 'lucide-react';

const SAMPLE_RESUME = `John Doe
Software Engineer

SKILLS
- Python (3 years)
- JavaScript / TypeScript (2 years)
- React, Node.js, Express
- PostgreSQL, Redis
- Docker, Kubernetes
- AWS (EC2, S3, Lambda)
- Git, CI/CD (GitHub Actions)
- REST APIs, GraphQL
- Testing (pytest, Jest)

EXPERIENCE
- Built scalable web applications
- Designed database schemas
- Implemented authentication & authorization`;

const SAMPLE_JOB = `Senior Full Stack Engineer

REQUIREMENTS
- 5+ years Python
- 3+ years React & TypeScript
- PostgreSQL, Redis
- AWS (ECS, RDS, CloudFront)
- Kubernetes, Docker
- GraphQL, REST API design
- System design & architecture
- Mentoring junior engineers

NICE TO HAVE
- Go, Rust
- Terraform
- Machine Learning basics`;

export function MatchingPage() {
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME);
  const [jobText, setJobText] = useState(SAMPLE_JOB);
  const [result, setResult] = useState<MatchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function extractSkills(text: string): string[] {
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
  }

  async function handleAnalyze() {
    setLoading(true);
    setError(null);

    try {
      const userSkills = extractSkills(resumeText);
      const jobSkills = extractSkills(jobText);

      const request: MatchRequest = { user_skills: userSkills, job_skills: jobSkills };
      const response = await matchSkills(request);
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setLoading(false);
    }
  }

  function handleSampleData() {
    setResumeText(SAMPLE_RESUME);
    setJobText(SAMPLE_JOB);
    setResult(null);
    setError(null);
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-surface-900">HireTrack AI</h1>
          <p className="text-surface-500 text-sm mt-1">Deterministic Skill Matching</p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <button
            onClick={handleSampleData}
            className="btn-secondary flex items-center gap-2"
            disabled={loading}
          >
            <RotateCcw className="w-4 h-4" />
            Load Sample Data
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <div className="input-pane">
          <label htmlFor="resume" className="block text-sm font-medium text-surface-700 mb-2">
            Your Resume / Skills
          </label>
          <textarea
            id="resume"
            value={resumeText}
            onChange={e => setResumeText(e.target.value)}
            placeholder="Paste your resume or list your skills..."
            className="w-full p-4 border border-surface-200 rounded-xl bg-white text-surface-900 font-mono text-sm min-h-[16rem] focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 transition-all resize-y"
            rows={10}
          />
        </div>

        <div className="input-pane">
          <label htmlFor="job" className="block text-sm font-medium text-surface-700 mb-2">
            Job Description / Requirements
          </label>
          <textarea
            id="job"
            value={jobText}
            onChange={e => setJobText(e.target.value)}
            placeholder="Paste job description or required skills..."
            className="w-full p-4 border border-surface-200 rounded-xl bg-white text-surface-900 font-mono text-sm min-h-[16rem] focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 transition-all resize-y"
            rows={10}
          />
        </div>
      </motion.div>

      <div className="flex justify-center">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary px-8 py-3 text-base font-semibold flex items-center gap-2"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? (
            <span className="animate-spin mr-2" />
          ) : (
            <Target className="w-5 h-5" />
          )}
          {loading ? 'Analyzing...' : 'Analyze Match'}
        </motion.button>
      </div>

      {error && (
        <div className="error-banner bg-red-50 border-red-200 text-red-600 border border-red-400 rounded-xl p-4 animate-fade-in">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SkillCoverage data={result} />

        <div className="lg:col-span-2">
          <SkillsList data={result} />
        </div>

        {!result && !loading && !error && (
          <div className="empty-state bg-white border border-surface-200 rounded-xl p-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
            </div>
            <p className="text-lg font-medium text-surface-900 mb-2 animate-fade-in">
              Enter your resume and a job description, then click <strong>Analyze Match</strong>.
            </p>
            <p className="text-surface-500 text-sm animate-fade-in">
              Or click <strong>Load Sample Data</strong> to see a demo.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
