import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Target, Sparkles, Loader2, Upload, FileText, X, Download } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Textarea';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { MatchingResults } from '../components/skill/MatchingResults';
import { matchSkills } from '../api/client';
import { uploadJobDescription } from '../api/client';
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
  const [jobUploading, setJobUploading] = useState(false);
  const [jobFile, setJobFile] = useState<File | null>(null);
  const [jobFileUrl, setJobFileUrl] = useState<string | null>(null);
  const jobFileRef = useRef<HTMLInputElement>(null);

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

  const handleJobFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }

    setJobUploading(true);
    setJobFile(file);

    try {
      const response = await uploadJobDescription(file);
      setJobFileUrl(response.url);
      setJobText(`[Uploaded PDF: ${file.name}]\n\n${jobText}`);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to upload job description');
    } finally {
      setJobUploading(false);
      if (jobFileRef.current) {
        jobFileRef.current.value = '';
      }
    }
  };

  const removeJobFile = () => {
    setJobFile(null);
    setJobFileUrl(null);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="page-header"
      >
        <div>
          <h1 className="page-header-title">
            <Target className="w-7 h-7" />
            Skill Match
          </h1>
          <p className="page-header-subtitle">Analyze how well your skills match job requirements</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => { setResumeText(SAMPLE_RESUME); setJobText(SAMPLE_JOB); setResult(null); setError(null); }}>
            Load Sample Data
          </Button>
          <Button onClick={handleAnalyze} disabled={loading} size="lg" className="btn-primary">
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
          className="p-4 rounded-lg bg-danger-50 border border-danger-200 text-danger-700"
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
          <Card className="card-elevated">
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
          <Card className="card-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Job Description</CardTitle>
                  <CardDescription>Upload PDF or paste job description here</CardDescription>
                </div>
                <label htmlFor="job-file-upload" className="cursor-pointer">
                  <Button variant="secondary" size="sm" disabled={jobUploading}>
                    {jobUploading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload PDF
                      </>
                    )}
                  </Button>
                  <input
                    ref={jobFileRef}
                    id="job-file-upload"
                    type="file"
                    accept="application/pdf"
                    onChange={handleJobFileSelect}
                    className="hidden"
                    disabled={jobUploading}
                  />
                </label>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* PDF Upload Zone */}
              <div className="upload-zone" onClick={() => jobFileRef.current?.click()}>
                <input
                  ref={jobFileRef}
                  type="file"
                  accept="application/pdf"
                  onChange={handleJobFileSelect}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  disabled={jobUploading}
                />
                <div className="relative z-10">
                  {jobUploading ? (
                    <div className="flex items-center justify-center gap-2 text-primary-600">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Uploading...</span>
                    </div>
                  ) : jobFileUrl ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-center gap-3 p-3 bg-primary-50 rounded-lg">
                        <FileText className="w-6 h-6 text-primary-600" />
                        <div className="text-left">
                          <p className="font-medium text-primary-900">PDF Uploaded</p>
                          <p className="text-sm text-primary-700">{jobFile?.name}</p>
                        </div>
                        <button
                          onClick={removeJobFile}
                          className="p-1 text-primary-500 hover:text-primary-700 hover:bg-primary-100 rounded transition-colors"
                          aria-label="Remove file"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-surface-500">PDF content extracted above. You can edit the text below.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="w-12 h-12 mx-auto text-surface-300 group-hover:text-primary-500 transition-colors">
                        <Upload className="w-12 h-12" />
                      </div>
                      <p className="text-surface-600">Click or drag to upload PDF job description</p>
                      <p className="text-xs text-surface-400">Max 10MB • PDF only</p>
                    </div>
                  )}
                </div>
              </div>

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