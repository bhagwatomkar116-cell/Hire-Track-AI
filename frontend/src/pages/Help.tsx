import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Mail, MessageSquare, ArrowRight, Check, HelpCircle, BookOpen, Zap, Shield, UserCircle, ChevronDown, LifeBuoy, Feather, ExternalLink, Star, Heart, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'How does the skill matching work?',
    answer: 'Our system analyzes your resume and the job description to extract relevant skills using advanced NLP. It then compares your skills against the job requirements and calculates a match percentage based on the overlap between your skills and the required skills, weighted by proficiency and recency.',
    category: 'Matching',
  },
  {
    question: 'Can I use this without an account?',
    answer: 'Yes! You can use the skill matching feature without creating an account. However, creating an account allows you to save your resume, track applications, access analytics, and get personalized job recommendations based on your profile.',
    category: 'Account',
  },
  {
    question: 'How accurate are the match scores?',
    answer: 'Match scores are based on keyword and skill overlap analysis with semantic understanding. They provide a good baseline but should not be the only factor in your decision. We recommend reviewing the detailed skill breakdown for each match and considering factors like company culture, role scope, and growth opportunities.',
    category: 'Matching',
  },
  {
    question: 'Is my data private?',
    answer: 'Yes, your data is encrypted at rest and in transit. We never share your personal data with third parties without your explicit consent. You can delete your account and all associated data at any time from Settings. We are GDPR and CCPA compliant.',
    category: 'Privacy',
  },
  {
    question: 'Can I export my data?',
    answer: 'Absolutely! You can export your resume, application history, skill profiles, and analytics reports from the Settings page. Data is exported in JSON and CSV formats for easy portability and backup.',
    category: 'Data',
  },
  {
    question: 'How often are job listings updated?',
    answer: 'Job listings are updated daily from our partner sources including company career pages, job boards, and API integrations. You can also manually add job descriptions for analysis using the Match page. Featured jobs are refreshed every 6 hours.',
    category: 'Jobs',
  },
  {
    question: 'What is the Gap Analysis feature?',
    answer: 'Gap Analysis identifies skills that are required for a job but missing from your profile. It provides learning resources, estimated time to acquire each skill, and prioritizes gaps based on their importance to the role and market demand.',
    category: 'Matching',
  },
  {
    question: 'How do I improve my match score?',
    answer: 'To improve match scores: 1) Keep your skill profiles updated with current proficiency levels, 2) Add relevant projects and certifications, 3) Tailor your resume keywords to match job descriptions, 4) Focus on acquiring high-impact missing skills identified in Gap Analysis.',
    category: 'Matching',
  },
];

const contactOptions = [
  {
    icon: Mail,
    title: 'Email Support',
    description: 'support@hiretrack.ai',
    action: 'Email Us',
    variant: 'primary',
    color: 'from-blue-500 to-blue-600',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
  },
  {
    icon: MessageSquare,
    title: 'Live Chat',
    description: 'Mon-Fri, 9am-6pm PST',
    action: 'Start Chat',
    variant: 'secondary',
    color: 'from-green-500 to-green-600',
    iconBg: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-600 dark:text-green-400',
  },
  {
    icon: BookOpen,
    title: 'Documentation',
    description: 'Guides, API docs, tutorials',
    action: 'Read Docs',
    variant: 'ghost',
    color: 'from-purple-500 to-purple-600',
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600 dark:text-purple-400',
  },
  {
    icon: UserCircle,
    title: 'Community Forum',
    description: 'Connect with job seekers',
    action: 'Join Forum',
    variant: 'ghost',
    color: 'from-pink-500 to-pink-600',
    iconBg: 'bg-pink-100 dark:bg-pink-900/30',
    iconColor: 'text-pink-600 dark:text-pink-400',
  },
];

const quickLinks = [
  { label: 'Getting Started', icon: Zap, href: '#getting-started' },
  { label: 'Skill Matching Guide', icon: Check, href: '#matching' },
  { label: 'Profile Optimization', icon: UserCircle, href: '#profile' },
  { label: 'Application Tracking', icon: BookOpen, href: '#tracking' },
  { label: 'Privacy Policy', icon: Shield, href: '/privacy' },
  { label: 'Terms of Service', icon: HelpCircle, href: '/terms' },
];

const categoryColors: Record<string, { bg: string; text: string; icon: string }> = {
  Matching: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-300', icon: 'text-green-600 dark:text-green-400' },
  Account: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300', icon: 'text-blue-600 dark:text-blue-400' },
  Privacy: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300', icon: 'text-red-600 dark:text-red-400' },
  Data: { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300', icon: 'text-amber-600 dark:text-amber-400' },
  Jobs: { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300', icon: 'text-purple-600 dark:text-purple-400' },
};

export function Help() {
  const headerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const categories = ['all', 'Matching', 'Account', 'Privacy', 'Data', 'Jobs'];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' });
      gsap.from(searchRef.current, { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out', delay: 0.1 });
      gsap.from(categoriesRef.current, { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out', delay: 0.2 });
      gsap.from(faqRef.current, { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out', delay: 0.3 });
      gsap.from(contactRef.current, { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out', delay: 0.4 });
      gsap.from(linksRef.current, { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out', delay: 0.5 });
    });
    return () => ctx.revert();
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-surface-900 via-primary-600 to-primary-400 bg-clip-text text-transparent">
            Help Center
          </h1>
          <p className="text-surface-500 mt-1">Find answers, explore guides, and get support</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="info" className="glass">v2.4.1</Badge>
          <Button variant="secondary" className="glass" asChild>
            <a href="/changelog" target="_blank" rel="noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Changelog
            </a>
          </Button>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        ref={searchRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="glass p-4 rounded-2xl">
          <div className="relative max-w-3xl">
            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-surface-400 w-5 h-5" />
            <Input
              placeholder="Search help articles, guides, and FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-14 h-14 text-lg glass bg-white/5 dark:bg-surface-900/50 border border-white/10 dark:border-white/5 focus:border-primary-500/50"
            />
            <div className="absolute right-5 top-1/2 transform -translate-y-1/2 text-surface-400 text-sm">
              ⌘K
            </div>
          </div>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        ref={categoriesRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="glass p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-100">Categories</h3>
            <Badge variant="neutral" className="glass text-xs">{filteredFaqs.length} articles</Badge>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist">
            {categories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => { setActiveCategory(category); setExpandedFaq(null); }}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap',
                  activeCategory === category
                    ? 'glass bg-gradient-to-r from-primary-500 to-primary-700 text-white shadow-lg'
                    : 'text-surface-600 dark:text-surface-400 hover:glass hover:text-surface-900 dark:hover:text-surface-100'
                )}
              >
                {category === 'all' ? (
                  <>
                    <HelpCircle className="w-4 h-4 mr-1 inline" />
                    All
                  </>
                ) : (
                  category
                )}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        ref={faqRef}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="glass">
          <CardHeader className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Frequently Asked Questions</CardTitle>
                <CardDescription>Quick answers to common questions</CardDescription>
              </div>
              {searchQuery && (
                <Button variant="ghost" size="sm" className="glass" onClick={() => setSearchQuery('')}>
                  <RotateCcw className="w-4 h-4 mr-1 dark:hidden" />
                  <RotateCcw className="w-4 h-4 mr-1 hidden dark:inline-block rotate-180" />
                  Clear Search
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <AnimatePresence mode="popLayout">
              <div className="space-y-3">
                {filteredFaqs.map((faq, index) => (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <motion.div className="glass overflow-hidden rounded-xl group" whileHover={{ boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)' }}>
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === faq.question ? null : faq.question)}
                        className="w-full text-left p-5 flex items-start gap-4"
                        aria-expanded={expandedFaq === faq.question}
                      >
                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5', categoryColors[faq.category].bg)}>
                          <Check className={cn('w-5 h-5', categoryColors[faq.category].icon)} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-surface-900 dark:text-surface-100">{faq.question}</span>
                            <Badge variant="neutral" className={cn('glass text-xs', categoryColors[faq.category].bg, categoryColors[faq.category].text)}>
                              {faq.category}
                            </Badge>
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: expandedFaq === faq.question ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-surface-400 flex-shrink-0"
                        >
                          <ChevronDown className="w-5 h-5" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {expandedFaq === faq.question && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden border-t border-white/10"
                          >
                            <div className="p-5 pt-0 text-surface-600 dark:text-surface-400">
                              <p className="leading-relaxed">{faq.answer}</p>
                              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
                                <Button variant="ghost" size="sm" className="glass">
                                  <Heart className="w-4 h-4 mr-1" /> Helpful
                                </Button>
                                <Button variant="ghost" size="sm" className="glass">
                                  <Feather className="w-4 h-4 mr-1" /> Share
                                </Button>
                                <span className="text-xs text-surface-500 ml-auto">Updated Jan 2025</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>

            {filteredFaqs.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-16 h-16 mx-auto mb-4 text-surface-300 glass rounded-full flex items-center justify-center">
                  <Search className="w-10 h-10" />
                </div>
                <h3 className="text-lg font-semibold text-surface-900 mb-2">No articles found</h3>
                <p className="text-surface-500 mb-4">Try adjusting your search or category filter</p>
                <Button variant="secondary" className="glass" onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>
                  <RotateCcw className="w-4 h-4 mr-2 dark:hidden" />
                  <RotateCcw className="w-4 h-4 mr-2 hidden dark:inline-block rotate-180" />
                  Reset Filters
                </Button>
              </motion.div>
            )}
          </CardContent>
        </div>
      </motion.div>

      {/* Contact Support */}
      <motion.div
        ref={contactRef}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="glass relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-primary-700/5" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-primary-500/10 to-transparent rounded-full blur-3xl" />
          <CardHeader className="p-6 border-b border-white/10 relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <LifeBuoy className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle>Still Need Help?</CardTitle>
                <CardDescription>Our support team is here to assist you</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 pt-0 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactOptions.map((option, index) => (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <Button
                    variant={option.variant as any}
                    className={cn(
                      'w-full h-28 flex flex-col items-center justify-center gap-3 p-5 text-center',
                      'hover:shadow-lg transition-all duration-300'
                    )}
                    asChild
                  >
                    <a href="#" target="_blank" rel="noreferrer" className="w-full h-full flex flex-col items-center justify-center gap-3">
                      <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', option.iconBg)}>
                        <option.icon className={cn('w-6 h-6', option.iconColor)} />
                      </div>
                      <div>
                        <p className="font-semibold text-surface-900 dark:text-surface-100 text-sm">{option.title}</p>
                        <p className="text-xs text-surface-500">{option.description}</p>
                      </div>
                      <div className={cn('w-8 h-8 rounded-full flex items-center justify-center', `bg-gradient-to-r ${option.color}`)}>
                        <ArrowRight className="w-4 h-4 text-white" />
                      </div>
                    </a>
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </div>
      </motion.div>

      {/* Quick Links */}
      <motion.div
        ref={linksRef}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="glass">
          <CardHeader className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Quick Links</CardTitle>
                <CardDescription>Jump to popular resources</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {quickLinks.map((link, index) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 p-4 rounded-xl hover:glass transition-colors text-left group"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                    <link.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-surface-700 dark:text-surface-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{link.label}</span>
                </motion.button>
              ))}
            </div>
          </CardContent>
        </div>
      </motion.div>

      {/* Feedback Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass"
      >
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-surface-900 dark:text-surface-100">Enjoying HireTrack AI?</p>
                <p className="text-sm text-surface-500">Help others discover us by leaving a review</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="secondary" className="glass">
                <Star className="w-4 h-4 mr-2 fill-current text-amber-500" />
                Rate Us
              </Button>
              <Button variant="primary" className="btn-primary glass">
                <ExternalLink className="w-4 h-4 mr-2" />
                Share Feedback
              </Button>
            </div>
          </div>
        </CardContent>
      </motion.div>
    </div>
  );
}