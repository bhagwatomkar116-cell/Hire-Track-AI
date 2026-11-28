import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Upload, FileText, RefreshCw, AlertCircle, CheckCircle, Sparkles, ArrowRight, Trash2, Eye, Download } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Textarea } from '../components/ui/Textarea';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface AnalysisResult {
  matchScore: number;
  skillsMatched: string[];
  skillsMissing: string[];
  suggestions: string[];
  atsScore: number;
  keywords: string[];
}

export function Resume() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadRef = useRef<HTMLDivElement>(null);
  const jdRef = useRef<HTMLDivElement>(null);
  const analyzeRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(uploadRef.current, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' });
      gsap.from(jdRef.current, { opacity: 0, y: 40, duration: 0.8, delay: 0.1, ease: 'power3.out' });
      gsap.from(analyzeRef.current, { opacity: 0, y: 40, duration: 0.8, delay: 0.2, ease: 'power3.out' });

      if (result) {
        gsap.from(resultRef.current, { opacity: 0, y: 40, duration: 0.8, delay: 0.3, ease: 'power3.out' });
        gsap.from(statsRef.current.map(el => el), {
          opacity: 0, y: 30, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.4,
          scrollTrigger: { trigger: statsRef.current[0], start: 'top 85%' },
        });
      }
    });
    return () => ctx.revert();
  }, [result]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'application/pdf' || file.name.endsWith('.pdf'))) {
      setResumeFile(file);
      setError(null);
      simulateUpload(file);
    } else {
      setError('Please upload a PDF file');
    }
  };

  const simulateUpload = (_file: File) => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && (file.type === 'application/pdf' || file.name.endsWith('.pdf'))) {
      setResumeFile(file);
      setError(null);
      simulateUpload(file);
    } else {
      setError('Please select a PDF file');
    }
  };

  const handleAnalyze = async () => {
    if (!resumeFile || !jobDescription.trim()) {
      setError('Please upload a resume and enter a job description');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    await new Promise(resolve => setTimeout(resolve, 2000));

    const mockResult: AnalysisResult = {
      matchScore: 87,
      skillsMatched: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'PostgreSQL', 'Docker'],
      skillsMissing: ['Kubernetes', 'AWS', 'Redis', 'Microservices', 'CI/CD'],
      suggestions: [
        'Add Kubernetes and AWS experience to your skills section',
        'Highlight microservices architecture projects',
        'Include CI/CD pipeline experience with GitHub Actions or GitLab CI',
        'Mention Redis caching implementations in your projects',
        'Quantify your impact with metrics (e.g., "reduced latency by 40%")',
      ],
      atsScore: 92,
      keywords: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'PostgreSQL', 'Docker', 'REST APIs', 'Jest', 'Tailwind CSS'],
    };

    setResult(mockResult);
    setIsAnalyzing(false);
  };

  const handleReset = () => {
    setResumeFile(null);
    setJobDescription('');
    setResult(null);
    setError(null);
    setUploadProgress(0);
  };

  const stats = result ? [
    { name: 'Match Score', value: result.matchScore, suffix: '%', icon: CheckCircle, color: 'from-green-500 to-emerald-500' },
    { name: 'ATS Score', value: result.atsScore, suffix: '%', icon: FileText, color: 'from-blue-500 to-cyan-500' },
    { name: 'Skills Matched', value: result.skillsMatched.length, suffix: '', icon: Sparkles, color: 'from-purple-500 to-violet-500' },
    { name: 'Skills Missing', value: result.skillsMissing.length, suffix: '', icon: AlertCircle, color: 'from-amber-500 to-orange-500' },
  ] : [];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-surface-900 via-primary-600 to-primary-400 bg-clip-text text-transparent">
            Resume Analyzer
          </h1>
          <p className="text-surface-500 mt-1">Upload your resume and paste a job description to get AI-powered match analysis</p>
        </div>
        <Button variant="ghost" onClick={handleReset} disabled={!resumeFile && !jobDescription && !result} className="glass">
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset
        </Button>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass border-amber-200 bg-amber-50/50 dark:bg-amber-900/20 p-4 rounded-xl flex items-center gap-3 text-amber-800 dark:text-amber-200"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resume Upload */}
        <motion.div
          ref={uploadRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="glass h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle>Upload Resume</CardTitle>
                  <CardDescription>PDF format, max 5MB</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div
                ref={uploadRef}
                className={cn(
                  'relative rounded-2xl border-2 border-dashed transition-all duration-300',
                  dragActive
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-surface-200 dark:border-surface-700 hover:border-primary-300 dark:hover:border-primary-700',
                  resumeFile && 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  id="resume-upload"
                  accept=".pdf"
                  onChange={handleFileSelect}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  disabled={isAnalyzing}
                />
                <label htmlFor="resume-upload" className="block p-8 text-center cursor-pointer">
                  {resumeFile ? (
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                        <FileText className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-surface-900 dark:text-surface-100">{resumeFile.name}</p>
                        <p className="text-sm text-surface-500">{(resumeFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                      {uploadProgress < 100 && (
                        <div className="w-full max-w-xs">
                          <div className="h-2 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${uploadProgress}%` }}
                              className="h-full bg-gradient-to-r from-primary-500 to-primary-700 rounded-full"
                            />
                          </div>
                          <p className="text-xs text-surface-500 mt-1 text-center">Uploading... {Math.round(uploadProgress)}%</p>
                        </div>
                      )}
                      {uploadProgress >= 100 && (
                        <Badge variant="success" className="glass">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Ready to analyze
                        </Badge>
                      )}
                      <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleReset(); }} className="glass">
                        <Trash2 className="w-4 h-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/10 to-primary-700/10 flex items-center justify-center">
                        <Upload className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="font-medium text-surface-900 dark:text-surface-100">Drag & drop your resume</p>
                        <p className="text-sm text-surface-500">or click to browse</p>
                      </div>
                      <p className="text-xs text-surface-400">PDF only • Max 5MB</p>
                    </div>
                  )}
                </label>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Job Description */}
        <motion.div
          ref={jdRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="glass h-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle>Job Description</CardTitle>
                  <CardDescription>Paste the full job posting</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Textarea
                placeholder="Paste the job description here...\n\nInclude requirements, responsibilities, and preferred qualifications."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={10}
                className="bg-white/5 dark:bg-surface-900/50 border-white/10 dark:border-white/5 focus:border-primary-500/50 resize-none"
                disabled={isAnalyzing}
              />
              <div className="flex items-center justify-between mt-3">
                <p className="text-xs text-surface-500">{jobDescription.length} characters</p>
                {jobDescription.length > 100 && (
                  <Badge variant="success" className="glass">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Good length
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Analyze Button */}
      <motion.div
        ref={analyzeRef}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex justify-center">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handleAnalyze}
              disabled={!resumeFile || !jobDescription.trim() || isAnalyzing}
              className="btn-primary px-12 py-4 text-lg glass group"
            >
              {isAnalyzing ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mr-2"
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
          </motion.div>
        </div>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            ref={resultRef}
            key="results"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="region" aria-label="Analysis Results">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.name}
                  ref={(el) => { statsRef.current[index] = el!; }}
                  data-stat={stat.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="glass group"
                  whileHover={{ y: -4, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)' }}
                >
                  <CardContent className="p-6 text-center">
                    <div className={cn('w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4', stat.color)}>
                      <stat.icon className="w-7 h-7 text-white" />
                    </div>
                    <p className="text-sm font-medium text-surface-500">{stat.name}</p>
                    <p className="text-4xl font-bold text-surface-900 dark:text-surface-100 mt-1">
                      {stat.value}{stat.suffix}
                    </p>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stat.value}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: 'easeOut' }}
                      className="h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden mt-3 mx-auto max-w-xs"
                    >
                      <div className={cn('h-full rounded-full', stat.color)} />
                    </motion.div>
                  </CardContent>
                </motion.div>
              ))}
            </div>

            {/* Skills Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Matched Skills */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Card className="glass">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <CardTitle>Skills Matched</CardTitle>
                          <CardDescription>{result.skillsMatched.length} skills found in your resume</CardDescription>
                        </div>
                      </div>
                      <Badge variant="success" className="glass">Strong Match</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex flex-wrap gap-2">
                      {result.skillsMatched.map((skill) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.6 + result.skillsMatched.indexOf(skill) * 0.05 }}
                          className="px-3 py-1.5 rounded-full text-sm font-medium glass bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800"
                          whileHover={{ scale: 1.05 }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Missing Skills */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Card className="glass">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                          <AlertCircle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <CardTitle>Skills to Develop</CardTitle>
                          <CardDescription>{result.skillsMissing.length} skills mentioned in job description</CardDescription>
                        </div>
                      </div>
                      <Badge variant="warning" className="glass">Gap</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex flex-wrap gap-2">
                      {result.skillsMissing.map((skill) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.6 + result.skillsMissing.indexOf(skill) * 0.05 }}
                          className="px-3 py-1.5 rounded-full text-sm font-medium glass bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                          whileHover={{ scale: 1.05 }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Suggestions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Card className="glass">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle>Improvement Suggestions</CardTitle>
                      <CardDescription>Actionable steps to increase your match score</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    {result.suggestions.map((suggestion, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + index * 0.1 }}
                        className="glass p-4 rounded-xl flex items-start gap-3 group hover:bg-white/10 transition-colors"
                        whileHover={{ x: 4 }}
                      >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-sm text-surface-700 dark:text-surface-300 pt-0.5">{suggestion}</p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Keywords */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Card className="glass">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle>ATS Keywords Found</CardTitle>
                      <CardDescription>Keywords that optimize your resume for ATS systems</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2">
                    {result.keywords.map((keyword) => (
                      <motion.span
                        key={keyword}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + result.keywords.indexOf(keyword) * 0.05 }}
                        className="px-3 py-1.5 rounded-full text-sm font-medium glass bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                        whileHover={{ scale: 1.05 }}
                      >
                        {keyword}
                      </motion.span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button className="btn-primary glass" asChild>
                <a href="/jobs" target="_blank" rel="noreferrer">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  Find Matching Jobs
                </a>
              </Button>
              <Button variant="secondary" className="glass">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button variant="ghost" className="glass">
                <Eye className="w-4 h-4 mr-2" />
                View Detailed Analysis
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      <AnimatePresence>
        {!result && !resumeFile && !jobDescription && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 mx-auto mb-6 glass rounded-2xl flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-primary-500" />
            </div>
            <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-2">Ready to analyze your resume?</h3>
            <p className="text-surface-500 max-w-md mx-auto">Upload your resume and paste a job description to get AI-powered insights on how well you match.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}