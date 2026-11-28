import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Upload, Copy, Sparkles, CheckCircle, FileText, X, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Textarea } from '../components/ui/Textarea';
import { Badge } from '../components/ui/Badge';
import { uploadResume, uploadJobDescription } from '../api/client';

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
  const [resumeUploading, setResumeUploading] = useState(false);
  const [jobUploading, setJobUploading] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobFile, setJobFile] = useState<File | null>(null);
  const [resumeFileUrl, setResumeFileUrl] = useState<string | null>(null);
  const [jobFileUrl, setJobFileUrl] = useState<string | null>(null);
  const resumeFileRef = useRef<HTMLInputElement>(null);
  const jobFileRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => setAnalyzing(false), 2000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResumeFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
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

    setResumeUploading(true);
    setResumeFile(file);

    try {
      const response = await uploadResume(file);
      setResumeFileUrl(response.url);
      setResumeText(`[Uploaded PDF: ${file.name}]\n\n${resumeText}`);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to upload resume');
    } finally {
      setResumeUploading(false);
      if (resumeFileRef.current) {
        resumeFileRef.current.value = '';
      }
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

  const removeResumeFile = () => {
    setResumeFile(null);
    setResumeFileUrl(null);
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
            <FileText className="w-7 h-7" />
            Resume
          </h1>
          <p className="page-header-subtitle">Manage your resume and job descriptions with PDF upload</p>
        </div>
        <Button className="btn-primary">
          <Download className="w-4 h-4 mr-2" />
          Export PDF
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resume Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card className="card-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Your Resume</CardTitle>
                  <CardDescription>Upload PDF or paste your resume content</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={handleCopy} title="Copy to clipboard">
                    {copied ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2 text-success-600" />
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
            <CardContent className="space-y-4">
              {/* PDF Upload Zone */}
              <div className="upload-zone" onClick={() => resumeFileRef.current?.click()}>
                <input
                  ref={resumeFileRef}
                  type="file"
                  accept="application/pdf"
                  onChange={handleResumeFileSelect}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  disabled={resumeUploading}
                />
                <div className="relative z-10">
                  {resumeUploading ? (
                    <div className="flex items-center justify-center gap-2 text-primary-600">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Uploading...</span>
                    </div>
                  ) : resumeFileUrl ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-center gap-3 p-3 bg-primary-50 rounded-lg">
                        <FileText className="w-6 h-6 text-primary-600" />
                        <div className="text-left">
                          <p className="font-medium text-primary-900">PDF Uploaded</p>
                          <p className="text-sm text-primary-700">{resumeFile?.name}</p>
                        </div>
                        <button
                          onClick={removeResumeFile}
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
                      <p className="text-surface-600">Click or drag to upload PDF resume</p>
                      <p className="text-xs text-surface-400">Max 10MB • PDF only</p>
                    </div>
                  )}
                </div>
              </div>

              <Textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume here..."
                className="min-h-[400px] font-mono text-sm"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Job Description Section */}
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
                  <CardDescription>Upload PDF or paste job description</CardDescription>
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="card-elevated bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary-900">Skills Analysis</h3>
                  <p className="text-primary-700 text-sm mt-0.5">Upload your resume and job description (PDF or text), then click analyze to get skill match insights.</p>
                </div>
              </div>
              <Button
                size="lg"
                onClick={handleAnalyze}
                disabled={analyzing}
                className="btn-primary shadow-lg hover:shadow-xl transition-all"
              >
                {analyzing ? (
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
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}