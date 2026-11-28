import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mail, MessageSquare, ArrowRight, Check, HelpCircle, BookOpen, Zap, Shield, UserCircle, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { cn } from '../lib/utils';

const faqs = [
  {
    question: 'How does the skill matching work?',
    answer: 'Our system analyzes your resume and the job description to extract relevant skills. It then compares your skills against the job requirements and calculates a match percentage based on the overlap between your skills and the required skills.',
    category: 'Matching',
  },
  {
    question: 'Can I use this without an account?',
    answer: 'Yes! You can use the skill matching feature without creating an account. However, creating an account allows you to save your resume, track applications, and access analytics.',
    category: 'Account',
  },
  {
    question: 'How accurate are the match scores?',
    answer: 'Match scores are based on keyword and skill overlap analysis. They provide a good baseline but should not be the only factor in your decision. We recommend reviewing the detailed skill breakdown for each match.',
    category: 'Matching',
  },
  {
    question: 'Is my data private?',
    answer: 'Yes, your data is encrypted and never shared with third parties without your consent. You can delete your account and all associated data at any time from Settings.',
    category: 'Privacy',
  },
  {
    question: 'Can I export my data?',
    answer: 'Absolutely! You can export your resume, application history, and analytics reports from the Settings page. Data is exported in JSON and CSV formats.',
    category: 'Data',
  },
  {
    question: 'How often are job listings updated?',
    answer: 'Job listings are updated daily from our partner sources. You can also manually add job descriptions for analysis using the Match page.',
    category: 'Jobs',
  },
];

const contactOptions = [
  {
    icon: Mail,
    title: 'Email Support',
    description: 'support@hiretrack.ai',
    action: 'Email Us',
    variant: 'primary',
  },
  {
    icon: MessageSquare,
    title: 'Live Chat',
    description: 'Available Mon-Fri, 9am-6pm PST',
    action: 'Start Chat',
    variant: 'secondary',
  },
  {
    icon: BookOpen,
    title: 'Documentation',
    description: 'Guides, API docs, and tutorials',
    action: 'Read Docs',
    variant: 'ghost',
  },
  {
    icon: UserCircle,
    title: 'Community Forum',
    description: 'Connect with other job seekers',
    action: 'Join Forum',
    variant: 'ghost',
  },
];

const quickLinks = [
  { label: 'Getting Started', icon: Zap },
  { label: 'Skill Matching Guide', icon: Check },
  { label: 'Profile Optimization', icon: UserCircle },
  { label: 'Application Tracking', icon: BookOpen },
  { label: 'Privacy Policy', icon: Shield },
  { label: 'Terms of Service', icon: HelpCircle },
];

export function Help() {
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

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Help Center</h1>
          <p className="text-surface-500 mt-1">Find answers and get support</p>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-surface-400 w-5 h-5" />
              <Input
                placeholder="Search help articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-lg"
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className="whitespace-nowrap"
                >
                  {category}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* FAQ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <Card className="overflow-hidden">
                <CardHeader className="p-0">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === faq.question ? null : faq.question)}
                    className="w-full text-left p-6 hover:bg-surface-50 transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', {
                        'bg-green-100 text-green-600': faq.category === 'Matching',
                        'bg-blue-100 text-blue-600': faq.category === 'Account',
                        'bg-red-100 text-red-600': faq.category === 'Privacy',
                        'bg-amber-100 text-amber-600': faq.category === 'Data',
                        'bg-purple-100 text-purple-600': faq.category === 'Jobs',
                        'bg-cyan-100 text-cyan-600': faq.category === 'Data',
                      })}>
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-surface-700">{faq.question}</span>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedFaq === faq.question ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-surface-400"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </button>
                </CardHeader>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <CardContent className="pb-6 px-6 pt-0 text-surface-600">
                    <p className="text-sm leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredFaqs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Search className="w-16 h-16 mx-auto mb-4 text-surface-300" />
            <h3 className="text-lg font-semibold text-surface-900 mb-2">No articles found</h3>
            <p className="text-surface-500">Try adjusting your search or category filter</p>
          </motion.div>
        )}
      </motion.div>

      {/* Contact Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
          <CardHeader>
            <CardTitle className="text-primary-900">Still Need Help?</CardTitle>
            <CardDescription className="text-primary-700">Our support team is here to assist you</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {contactOptions.map((option, index) => (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <Button
                    variant={option.variant as any}
                    className="w-full h-24 flex flex-col items-center justify-center gap-3 p-4"
                  >
                    <option.icon className="w-6 h-6 text-primary-600" />
                    <div className="text-center">
                      <p className="font-medium text-primary-900 text-sm">{option.title}</p>
                      <p className="text-xs text-primary-700">{option.description}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary-600" />
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {quickLinks.map((link, index) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="flex items-center gap-2 p-3 rounded-lg hover:bg-surface-50 transition-colors text-left"
                >
                  <link.icon className="w-5 h-5 text-primary-600" />
                  <span className="text-sm text-surface-700">{link.label}</span>
                </motion.button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}