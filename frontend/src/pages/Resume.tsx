import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Upload, Copy, Sparkles, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Textarea } from '../components/ui/Textarea';

const SAMPLE_RESUME = `John Doe
Software Engineer

Summary
Experienced backend developer with 5+ years in Python, FastAPI, and PostgreSQL. Passionate about scalable systems and clean architecture.

Skills
• Python, JavaScript/TypeScript, React
• FastAPI, Django REST Framework
• PostgreSQL, Redis, Celery
• Docker, Kubernetes, AWS
• REST APIs, GraphQL, System Design

Experience
Senior Backend Developer, Tech Company
• Developed REST APIs serving 1M+ daily requests
• Implemented caching strategies reducing latency by 40%
• Led migration to microservices architecture
• Mentored junior developers

Backend Developer, Startup
• Built scalable web applications using FastAPI
• Implemented real-time features with WebSocket
• Optimized database queries and query performance
• Automated CI/CD pipelines`;

const SAMPLE_JOB = `Senior Backend Engineer
Requirements
• 5+ years experience with Python or Node.js
• Experience with FastAPI, Django, or Flask
• Strong PostgreSQL knowledge
• Docker and Kubernetes experience
• Knowledge of cloud platforms (AWS)
• System design and architecture experience
• Experience with event-driven architecture`;

export function Resume() {
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME);
  const [jobText, setJobText] = useState(SAMPLE_JOB);
  const [analyzing, setAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => setAnalyzing(false), 2000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Resume</h1>
          <p className="text-surface-500 mt-1">Manage your resume and job descriptions</p>
        </div>
        <Button>
          <Download className="w-4 h-4 mr-2" />
          Export PDF
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Your Resume</CardTitle>
                  <CardDescription>Copy or edit your resume content</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={handleCopy} title="Copy to clipboard">
                    {copied ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </>
                    )}
                  </Button>
                  <Button variant="secondary" size="sm">
                    <Sparkles className="w-4 h-4 mr-2" />
                    AI Enhance
                  </Button>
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
                  <CardDescription>Paste job description or requirements</CardDescription>
                </div>
                <Button variant="secondary" size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </Button>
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary-600 text-white flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary-900">Skills Analysis</h3>
                  <p className="text-primary-700 text-sm mt-0.5">Enter your resume and job description above, then click analyze to get skill match insights.</p>
                </div>
              </div>
              <Button
                size="lg"
                onClick={handleAnalyze}
                disabled={analyzing}
                className="shadow-lg hover:shadow-xl transition-all"
              >
                {analyzing ? (
                  <>
                    <motion.div
                      className="spinner-sm mr-2"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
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
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}