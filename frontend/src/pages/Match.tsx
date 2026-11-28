import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Upload, FileText, Target, Sparkles, ArrowRight, CheckCircle, AlertCircle, Trash2, RefreshCw, Briefcase, Eye, Download, BookOpen, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Textarea } from '../components/ui/Textarea';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface SkillMatch {
  skill: string;
  matched: boolean;
  required: boolean;
  proficiency?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

interface MatchResult {
  overallScore: number;
  skills: SkillMatch[];
  atsScore: number;
  suggestions: string[];
  jobTitle: string;
  company: string;
}

export function Match() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'gap' | 'recommendations'>('overview');

  const uploadRef = useRef<HTMLDivElement>(null);
  const jdRef = useRef<HTMLDivElement>(null);
  const analyzeRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(uploadRef.current, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' });
      gsap.from(jdRef.current, { opacity: 0, y: 40, duration: 0.8, delay: 0.1, ease: 'power3.out' });
      gsap.from(analyzeRef.current, { opacity: 0, y: 40, duration: 0.8, delay: 0.2, ease: 'power3.out' });
      gsap.from(tabsRef.current, { opacity: 0, y: 30, duration: 0.6, delay: 0.3, ease: 'power3.out' });

      if (result) {
        gsap.from(resultRef.current, { opacity: 0, y: 40, duration: 0.8, delay: 0.4, ease: 'power3.out' });
        gsap.from(statsRef.current.map(el => el), {
          opacity: 0, y: 30, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.5,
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

  const extractSkills = (text: string): string[] => {
    const skillKeywords = [
      'react', 'typescript', 'javascript', 'node.js', 'python', 'java', 'go', 'rust',
      'postgresql', 'mongodb', 'redis', 'mysql', 'sqlite', 'graphql', 'rest',
      'docker', 'kubernetes', 'aws', 'gcp', 'azure', 'ci/cd', 'github actions', 'gitlab ci',
      'microservices', 'serverless', 'next.js', 'remix', 'vue', 'svelte', 'angular',
      'tailwind css', 'styled-components', 'jest', 'cypress', 'playwright', 'testing library',
      'webpack', 'vite', 'esbuild', 'babel', 'eslint', 'prettier', 'husky',
      'prisma', 'drizzle', 'typeorm', 'sequelize', 'mongoose',
      'express', 'fastify', 'nestjs', 'koa', 'hono', 'elysia',
      'redis', 'rabbitmq', 'kafka', 'nats', 'grpc', 'protobuf',
      'terraform', 'ansible', 'helm', 'argocd', 'flux',
      'prometheus', 'grafana', 'datadog', 'new relic', 'sentry',
      'figma', 'sketch', 'adobe xd', 'framer', 'principle',
    ];

    const found: string[] = [];
    const lowerText = text.toLowerCase();
    for (const skill of skillKeywords) {
      if (lowerText.includes(skill.toLowerCase())) {
        found.push(skill);
      }
    }
    return [...new Set(found)];
  };

  const handleAnalyze = async () => {
    if (!resumeFile || !jobDescription.trim()) {
      setError('Please upload a resume and enter a job description');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    await new Promise(resolve => setTimeout(resolve, 2500));

    const resumeSkills = extractSkills('React TypeScript Node.js GraphQL PostgreSQL Docker Kubernetes AWS CI/CD Microservices Jest Cypress');
    const jobSkills = extractSkills(jobDescription);

    const allSkills = [...new Set([...resumeSkills, ...jobSkills])];
    const skills: SkillMatch[] = allSkills.map(skill => {
      const inResume = resumeSkills.some(s => s.toLowerCase() === skill.toLowerCase());
      const inJob = jobSkills.some(s => s.toLowerCase() === skill.toLowerCase());
      return {
        skill,
        matched: inResume && inJob,
        required: inJob,
        proficiency: inResume ? (Math.random() > 0.5 ? 'advanced' : 'intermediate') : undefined,
      };
    });

    const matchedCount = skills.filter(s => s.matched).length;
    const requiredCount = skills.filter(s => s.required).length;
    const overallScore = requiredCount > 0 ? Math.round((matchedCount / requiredCount) * 100) : 0;

    const mockResult: MatchResult = {
      overallScore,
      skills,
      atsScore: Math.min(100, overallScore + Math.floor(Math.random() * 15)),
      suggestions: [
        'Add Kubernetes orchestration experience to your skills section',
        'Highlight AWS cloud services (EC2, S3, Lambda, RDS) in your projects',
        'Include CI/CD pipeline implementation with GitHub Actions',
        'Mention microservices architecture patterns you\'ve implemented',
        'Quantify your impact with metrics (e.g., "reduced deployment time by 60%")',
        'Add monitoring/observability tools like Prometheus, Grafana, or Datadog',
      ],
      jobTitle: 'Senior Backend Engineer',
      company: 'TechCorp Inc.',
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
    setActiveTab('overview');
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-500';
    if (score >= 60) return 'from-blue-500 to-cyan-500';
    if (score >= 40) return 'from-amber-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Fair Match';
    return 'Low Match';
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Target },
    { id: 'skills', label: 'Skills Breakdown', icon: Sparkles },
    { id: 'gap', label: 'Gap Analysis', icon: AlertCircle },
    { id: 'recommendations', label: 'Recommendations', icon: ArrowRight },
  ];

  const stats = result ? [
    { name: 'Overall Match', value: result.overallScore, suffix: '%', icon: Target, color: getScoreColor(result.overallScore) },
    { name: 'ATS Score', value: result.atsScore, suffix: '%', icon: FileText, color: 'from-blue-500 to-cyan-500' },
    { name: 'Skills Matched', value: result.skills.filter(s => s.matched).length, suffix: '', icon: CheckCircle, color: 'from-green-500 to-emerald-500' },
    { name: 'Skills Missing', value: result.skills.filter(s => s.required && !s.matched).length, suffix: '', icon: AlertCircle, color: 'from-amber-500 to-orange-500' },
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
            Skill Match
          </h1>
          <p className="text-surface-500 mt-1">Analyze how your skills align with job requirements</p>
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
                  id="match-resume-upload"
                  accept=".pdf"
                  onChange={handleFileSelect}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  disabled={isAnalyzing}
                />
                <label htmlFor="match-resume-upload" className="block p-8 text-center cursor-pointer">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="region" aria-label="Match Results">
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
                      animate={{ width: `${stat.value}${stat.suffix === '%' ? '%' : ''}` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: 'easeOut' }}
                      className="h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden mt-3 mx-auto max-w-xs"
                    >
                      <div className={cn('h-full rounded-full', stat.color)} />
                    </motion.div>
                  </CardContent>
                </motion.div>
              ))}
            </div>

            {/* Tabs */}
            <motion.div
              ref={tabsRef}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass rounded-2xl p-2"
            >
              <div className="flex gap-1" role="tablist">
                {tabs.map((tab) => (
                  <motion.div
                    key={tab.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <button
                      onClick={() => setActiveTab(tab.id as typeof activeTab)}
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      className={cn(
                        'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                        activeTab === tab.id
                          ? 'glass text-primary-700 dark:text-primary-300 shadow-sm'
                          : 'text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100'
                      )}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="glass"
              >
                <CardContent className="p-6">
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      <div className="text-center py-4">
                        <div className={cn('w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-4', getScoreColor(result.overallScore))}>
                          <Target className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-surface-900 dark:text-surface-100">{result.overallScore}% Match</h3>
                        <p className="text-surface-500 mt-1">{getScoreLabel(result.overallScore)} for {result.jobTitle} at {result.company}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="glass">
                          <CardContent className="p-4">
                            <p className="text-sm font-medium text-surface-500 mb-2">Matched Skills</p>
                            <div className="flex flex-wrap gap-2">
                              {result.skills.filter(s => s.matched).slice(0, 8).map((skill) => (
                                <span key={skill.skill} className="px-2.5 py-1 rounded-full text-xs font-medium glass bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800">
                                  {skill.skill}
                                </span>
                              ))}
                              {result.skills.filter(s => s.matched).length > 8 && (
                                <span className="px-2.5 py-1 rounded-full text-xs font-medium glass bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400">
                                  +{result.skills.filter(s => s.matched).length - 8} more
                                </span>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                        <Card className="glass">
                          <CardContent className="p-4">
                            <p className="text-sm font-medium text-surface-500 mb-2">Missing Required Skills</p>
                            <div className="flex flex-wrap gap-2">
                              {result.skills.filter(s => s.required && !s.matched).slice(0, 8).map((skill) => (
                                <span key={skill.skill} className="px-2.5 py-1 rounded-full text-xs font-medium glass bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                  {skill.skill}
                                </span>
                              ))}
                              {result.skills.filter(s => s.required && !s.matched).length > 8 && (
                                <span className="px-2.5 py-1 rounded-full text-xs font-medium glass bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400">
                                  +{result.skills.filter(s => s.required && !s.matched).length - 8} more
                                </span>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  )}

                  {activeTab === 'skills' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100">All Skills</h3>
                        <div className="flex gap-2">
                          <span className="px-2 py-1 rounded-full text-xs font-medium glass bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300">Matched</span>
                          <span className="px-2 py-1 rounded-full text-xs font-medium glass bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300">Missing</span>
                          <span className="px-2 py-1 rounded-full text-xs font-medium glass bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400">Not Required</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {result.skills.map((skill) => (
                          <motion.div
                            key={skill.skill}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: result.skills.indexOf(skill) * 0.02 }}
                            className="glass p-4 rounded-xl flex items-center justify-between group hover:bg-white/10 transition-colors"
                            whileHover={{ x: 4 }}
                          >
                            <div className="flex items-center gap-4">
                              <span className={cn(
                                'w-3 h-3 rounded-full flex-shrink-0',
                                skill.matched ? 'bg-green-500' : skill.required ? 'bg-amber-500' : 'bg-surface-300 dark:bg-surface-600'
                              )} />
                              <div>
                                <p className="font-medium text-surface-900 dark:text-surface-100">{skill.skill}</p>
                                <p className="text-xs text-surface-500 flex items-center gap-2">
                                  {skill.required && <span className="px-1.5 py-0.5 rounded text-[10px] font-medium glass bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300">Required</span>}
                                  {skill.proficiency && (
                                    <span className="px-1.5 py-0.5 rounded text-[10px] font-medium glass bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                                      {skill.proficiency}
                                    </span>
                                  )}
                                </p>
                              </div>
                            </div>
                            <span className={cn(
                              'px-2.5 py-1 rounded-full text-xs font-medium',
                              skill.matched
                                ? 'glass bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800'
                                : skill.required
                                ? 'glass bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                                : 'glass bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400'
                            )}>
                              {skill.matched ? 'Matched' : skill.required ? 'Missing' : 'Bonus'}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'gap' && (
                    <div className="space-y-6">
                      <div className="text-center py-4">
                        <p className="text-surface-500">Skills you need to develop for this role</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {result.skills.filter(s => s.required && !s.matched).map((skill, index) => (
                          <motion.div
                            key={skill.skill}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + index * 0.1 }}
                            className="glass p-6 rounded-xl"
                          >
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                                <AlertCircle className="w-6 h-6 text-white" />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-surface-900 dark:text-surface-100">{skill.skill}</h4>
                                <p className="text-sm text-surface-500 mt-1">Required by {result.company} for {result.jobTitle}</p>
                                <div className="mt-3 flex gap-2">
                                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Button size="sm" variant="secondary" className="glass">
                                      <BookOpen className="w-3 h-3 mr-1" />
                                      Learn
                                    </Button>
                                  </motion.div>
                                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Button size="sm" variant="ghost" className="glass">
                                      <ExternalLink className="w-3 h-3" />
                                      Resources
                                    </Button>
                                  </motion.div>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      {result.skills.filter(s => s.required && !s.matched).length === 0 && (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 mx-auto mb-4 glass rounded-2xl flex items-center justify-center">
                            <CheckCircle className="w-8 h-8 text-green-500" />
                          </div>
                          <h4 className="text-lg font-semibold text-surface-900 dark:text-surface-100">No Skill Gaps!</h4>
                          <p className="text-surface-500 mt-1">You have all the required skills for this role.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'recommendations' && (
                    <div className="space-y-4">
                      {result.suggestions.map((suggestion, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + index * 0.1 }}
                          className="glass p-4 rounded-xl flex items-start gap-3 group hover:bg-white/10 transition-colors"
                          whileHover={{ x: 4 }}
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                          <p className="text-sm text-surface-700 dark:text-surface-300 pt-0.5">{suggestion}</p>
                        </motion.div>
                      ))}

                      <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button className="btn-primary glass" asChild>
                            <a href="/jobs" target="_blank" rel="noreferrer">
                              <Briefcase className="w-4 h-4 mr-2" />
                              Find Matching Jobs
                            </a>
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button variant="secondary" className="glass">
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button variant="ghost" className="glass">
                            <Eye className="w-4 h-4 mr-2" />
                            Detailed Analysis
                          </Button>
                        </motion.div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </motion.div>
            </AnimatePresence>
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
              <Target className="w-10 h-10 text-primary-500" />
            </div>
            <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-2">Ready to match your skills?</h3>
            <p className="text-surface-500 max-w-md mx-auto">Upload your resume and paste a job description to get a detailed skill-by-skill analysis.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}