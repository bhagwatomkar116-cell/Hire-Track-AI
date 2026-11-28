import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bell, Lock, User, Globe, CreditCard, Shield, LogOut, Mail, Smartphone, Layers, Palette, Save, RotateCcw, Trash2, Key, Sun, Monitor } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Switch } from './Settings/Switch';
import { Badge } from '../components/ui/Badge';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface Field {
  label: string;
  type: 'text' | 'email' | 'tel' | 'password' | 'select';
  value: string;
  options?: string[];
  placeholder?: string;
}

interface Section {
  key: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  bgColor: string;
  description: string;
  fields: Field[];
}

export function Settings() {
  const sectionsRef = useRef<HTMLDivElement[]>([]);
  const notificationRef = useRef<HTMLDivElement>(null);
  const dangerRef = useRef<HTMLDivElement>(null);
  const logoutRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security' | 'appearance' | 'billing' | 'privacy'>('profile');
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    push: false,
    sms: false,
    weeklyDigest: true,
    jobs: true,
    applications: true,
    interviews: false,
  });
  const [securitySettings, setSecuritySettings] = useState({
    twoFactor: false,
    loginAlerts: true,
    sessionTimeout: '30',
  });
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: 'system',
    language: 'en',
    compactMode: false,
    animations: true,
  });
  const [billingInfo, _setBillingInfo] = useState({
    plan: 'Pro',
    nextBilling: '2025-01-15',
    cardLast4: '4242',
  });
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    dataSharing: false,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' });
      gsap.from(sectionsRef.current.map(el => el), {
        opacity: 0, y: 40, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger: sectionsRef.current[0], start: 'top 85%' },
      });
      if (notificationRef.current) {
        gsap.from(notificationRef.current, { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out', delay: 0.2 });
      }
      if (dangerRef.current) {
        gsap.from(dangerRef.current, { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out', delay: 0.3 });
      }
      if (logoutRef.current) {
        gsap.from(logoutRef.current, { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out', delay: 0.4 });
      }
    });
    return () => ctx.revert();
  }, [activeTab]);

  const sections: Section[] = [
    {
      key: 'profile',
      title: 'Profile',
      icon: User,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      description: 'Personal information and public profile',
      fields: [
        { label: 'Full Name', type: 'text', value: 'John Doe', placeholder: 'Enter your name' },
        { label: 'Email Address', type: 'email', value: 'john@example.com', placeholder: 'Enter your email' },
        { label: 'Phone Number', type: 'tel', value: '+1 (555) 123-4567', placeholder: 'Enter phone number' },
        { label: 'Location', type: 'text', value: 'San Francisco, CA', placeholder: 'City, State' },
        { label: 'Bio', type: 'text', value: 'Senior Backend Engineer passionate about scalable systems', placeholder: 'Short bio for your profile' },
        { label: 'Website', type: 'text', value: 'https://johndoe.dev', placeholder: 'Personal website or portfolio' },
      ],
    },
    {
      key: 'notifications',
      title: 'Notifications',
      icon: Bell,
      iconColor: 'text-amber-600',
      bgColor: 'bg-amber-100 dark:bg-amber-900/30',
      description: 'Configure how you receive job alerts and updates',
      fields: [],
    },
    {
      key: 'security',
      title: 'Security',
      icon: Lock,
      iconColor: 'text-red-600',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
      description: 'Password, 2FA, and account security',
      fields: [
        { label: 'Current Password', type: 'password', value: '', placeholder: 'Enter current password' },
        { label: 'New Password', type: 'password', value: '', placeholder: 'Enter new password' },
        { label: 'Confirm Password', type: 'password', value: '', placeholder: 'Confirm new password' },
      ],
    },
    {
      key: 'appearance',
      title: 'Appearance',
      icon: Palette,
      iconColor: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
      description: 'Customize your dashboard look and feel',
      fields: [
        { label: 'Theme', type: 'select', value: 'system', options: ['Light', 'Dark', 'System'], placeholder: 'Select theme' },
        { label: 'Language', type: 'select', value: 'en', options: ['English', 'Spanish', 'French', 'German'], placeholder: 'Select language' },
      ],
    },
    {
      key: 'billing',
      title: 'Billing',
      icon: CreditCard,
      iconColor: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      description: 'Subscription and payment management',
      fields: [],
    },
    {
      key: 'privacy',
      title: 'Privacy',
      icon: Shield,
      iconColor: 'text-cyan-600',
      bgColor: 'bg-cyan-100 dark:bg-cyan-900/30',
      description: 'Data sharing and privacy preferences',
      fields: [],
    },
  ];

  const activeSection = sections.find(s => s.key === activeTab) || sections[0];

  const toggleNotification = (key: keyof typeof notificationSettings) => {
    setNotificationSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSecurity = (key: keyof typeof securitySettings) => {
    setSecuritySettings(prev => ({ ...prev, [key]: Boolean(!prev[key]) }));
  };

  const toggleAppearance = (key: keyof typeof appearanceSettings) => {
    if (key === 'theme' || key === 'language') return;
    setAppearanceSettings(prev => ({ ...prev, [key]: Boolean(!prev[key]) }));
  };

  const togglePrivacy = (key: keyof typeof privacySettings) => {
    setPrivacySettings(prev => ({ ...prev, [key]: Boolean(!prev[key]) }));
  };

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
            Settings
          </h1>
          <p className="text-surface-500 mt-1">Manage your account, preferences, and security</p>
        </div>
        <Button className="btn-primary glass" onClick={() => {}}>Save All Changes</Button>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass p-1 rounded-2xl"
      >
        <div className="flex flex-wrap gap-1" role="tablist">
          {sections.map((section) => (
            <button
              key={section.key}
              role="tab"
              aria-selected={activeTab === section.key}
              onClick={() => setActiveTab(section.key as typeof activeTab)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap',
                activeTab === section.key
                  ? 'glass bg-gradient-to-r from-primary-500 to-primary-700 text-white shadow-lg'
                  : 'text-surface-600 dark:text-surface-400 hover:glass hover:text-surface-900 dark:hover:text-surface-100'
              )}
            >
              <section.icon className={cn('w-4 h-4', activeTab === section.key ? 'text-white' : section.iconColor)} />
              {section.title}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Active Section Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            ref={(el) => { sectionsRef.current[0] = el!; }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass"
          >
            <CardHeader className="p-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', activeSection.bgColor)}>
                  <activeSection.icon className={cn('w-6 h-6', activeSection.iconColor)} />
                </div>
                <div>
                  <CardTitle>{activeSection.title} Settings</CardTitle>
                  <CardDescription>{activeSection.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              {/* Form Fields */}
              {activeSection.fields.length > 0 && (
                <div className="space-y-5">
                  {activeSection.fields.map((field, index) => (
                    <motion.div
                      key={field.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 items-center"
                    >
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">{field.label}</label>
                      <div>
                        {field.type === 'select' && field.options ? (
                          <select
                            defaultValue={field.value}
                            className="w-full glass h-12 px-4 text-sm bg-white/5 dark:bg-surface-900/50 border border-white/10 dark:border-white/5 rounded-xl focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                          >
                            {field.options.map((option) => (
                              <option key={option} value={option.toLowerCase()}>{option}</option>
                            ))}
                          </select>
                        ) : (
                          <Input
                            type={field.type}
                            placeholder={field.placeholder || field.label}
                            defaultValue={field.value}
                            className="h-12 glass bg-white/5 dark:bg-surface-900/50 border border-white/10 dark:border-white/5 rounded-xl focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                          />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Notifications Settings */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-surface-900 dark:text-surface-100 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary-500" /> Delivery Methods
                      </h4>
                      <div className="space-y-3">
                        {[
                          { key: 'email', label: 'Email Notifications', desc: 'Receive job alerts and updates via email', icon: Mail },
                          { key: 'push', label: 'Push Notifications', desc: 'Get real-time browser notifications', icon: Monitor },
                          { key: 'sms', label: 'SMS Notifications', desc: 'Receive text message alerts for important updates', icon: Smartphone },
                          { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Send a weekly summary of your activity and matches', icon: Layers },
                        ].map((item, index) => (
                          <motion.div
                            key={item.key}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + index * 0.05 }}
                            className="glass p-4 rounded-xl flex items-center justify-between gap-4"
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400')}>
                                <item.icon className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="font-medium text-surface-900 dark:text-surface-100">{item.label}</p>
                                <p className="text-xs text-surface-500">{item.desc}</p>
                              </div>
                            </div>
                            <Switch
                              checked={Boolean(notificationSettings[item.key as keyof typeof notificationSettings])}
                              onCheckedChange={() => toggleNotification(item.key as keyof typeof notificationSettings)}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-surface-900 dark:text-surface-100 flex items-center gap-2">
                        <Bell className="w-4 h-4 text-primary-500" /> Event Types
                      </h4>
                      <div className="space-y-3">
                        {[
                          { key: 'jobs', label: 'New Job Matches', desc: 'Get notified when new relevant jobs are posted' },
                          { key: 'applications', label: 'Application Updates', desc: 'Get updates when your applications change status' },
                          { key: 'interviews', label: 'Interview Reminders', desc: 'Get reminded about upcoming interviews' },
                        ].map((item, index) => (
                          <motion.div
                            key={item.key}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + index * 0.05 }}
                            className="glass p-4 rounded-xl flex items-center justify-between gap-4"
                          >
                            <div className="flex-1">
                              <p className="font-medium text-surface-900 dark:text-surface-100">{item.label}</p>
                              <p className="text-xs text-surface-500">{item.desc}</p>
                            </div>
                            <Switch
                              checked={Boolean(notificationSettings[item.key as keyof typeof notificationSettings])}
                              onCheckedChange={() => toggleNotification(item.key as keyof typeof notificationSettings)}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Settings */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  {activeSection.fields.length > 0 && (
                    <div className="space-y-5 pb-6 border-b border-white/10">
                      {activeSection.fields.map((field, index) => (
                        <motion.div
                          key={field.label}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 + index * 0.05 }}
                          className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 items-center"
                        >
                          <label className="text-sm font-medium text-surface-700 dark:text-surface-300">{field.label}</label>
                          <Input
                            type={field.type}
                            placeholder={field.placeholder || field.label}
                            className="h-12 glass bg-white/5 dark:bg-surface-900/50 border border-white/10 dark:border-white/5 rounded-xl focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                          />
                        </motion.div>
                      ))}
                    </div>
                  )}
                  <div className="space-y-4 pt-6">
                    <h4 className="text-sm font-semibold text-surface-900 dark:text-surface-100 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-primary-500" /> Account Security
                    </h4>
                    <div className="space-y-3">
                      {[
                        { key: 'twoFactor', label: 'Two-Factor Authentication', desc: 'Add an extra layer of security to your account', icon: Key },
                        { key: 'loginAlerts', label: 'Login Alerts', desc: 'Get notified when someone logs into your account', icon: Bell },
                      ].map((item, index) => (
                        <motion.div
                          key={item.key}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + index * 0.05 }}
                          className="glass p-4 rounded-xl flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3 flex-1">
                            <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400')}>
                              <item.icon className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium text-surface-900 dark:text-surface-100">{item.label}</p>
                              <p className="text-xs text-surface-500">{item.desc}</p>
                            </div>
                          </div>
                          <Switch
                            checked={Boolean(securitySettings[item.key as keyof typeof securitySettings])}
                            onCheckedChange={() => toggleSecurity(item.key as keyof typeof securitySettings)}
                          />
                        </motion.div>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 items-center">
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Session Timeout</label>
                      <select
                        defaultValue={securitySettings.sessionTimeout}
                        onChange={(e) => setSecuritySettings(prev => ({ ...prev, sessionTimeout: e.target.value }))}
                        className="glass h-12 px-4 text-sm bg-white/5 dark:bg-surface-900/50 border border-white/10 dark:border-white/5 rounded-xl focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                      >
                        <option value="15">15 minutes</option>
                        <option value="30">30 minutes</option>
                        <option value="60">1 hour</option>
                        <option value="120">2 hours</option>
                        <option value="480">8 hours</option>
                      </select>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-white/10">
                    <Button variant="secondary" className="glass">Update Password</Button>
                  </div>
                </div>
              )}

              {/* Appearance Settings */}
              {activeTab === 'appearance' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-surface-900 dark:text-surface-100 flex items-center gap-2">
                        <Palette className="w-4 h-4 text-primary-500" /> Display
                      </h4>
                      <div className="space-y-3">
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 }}
                          className="glass p-4 rounded-xl flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                              <Sun className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium text-surface-900 dark:text-surface-100">Theme</p>
                              <p className="text-xs text-surface-500">Choose your preferred color scheme</p>
                            </div>
                          </div>
                          <select
                            defaultValue={appearanceSettings.theme}
                            onChange={(e) => setAppearanceSettings(prev => ({ ...prev, theme: e.target.value }))}
                            className="glass h-10 px-3 text-sm bg-white/5 dark:bg-surface-900/50 border border-white/10 dark:border-white/5 rounded-lg focus:border-primary-500/50"
                          >
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                            <option value="system">System</option>
                          </select>
                        </motion.div>
                        {[
                          { key: 'compactMode', label: 'Compact Mode', desc: 'Reduce spacing for denser information display', icon: Layers },
                          { key: 'animations', label: 'Animations', desc: 'Enable motion effects and transitions', icon: RotateCcw },
                        ].map((item, index) => (
                          <motion.div
                            key={item.key}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + (index + 1) * 0.05 }}
                            className="glass p-4 rounded-xl flex items-center justify-between gap-4"
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400')}>
                                <item.icon className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="font-medium text-surface-900 dark:text-surface-100">{item.label}</p>
                                <p className="text-xs text-surface-500">{item.desc}</p>
                              </div>
                            </div>
                            <Switch
                              checked={Boolean(appearanceSettings[item.key as keyof typeof appearanceSettings])}
                              onCheckedChange={() => toggleAppearance(item.key as keyof typeof appearanceSettings)}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-surface-900 dark:text-surface-100 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-primary-500" /> Localization
                      </h4>
                      <div className="space-y-3">
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 }}
                          className="glass p-4 rounded-xl"
                        >
                          <p className="font-medium text-surface-900 dark:text-surface-100 mb-3">Language</p>
                          <select
                            defaultValue={appearanceSettings.language}
                            onChange={(e) => setAppearanceSettings(prev => ({ ...prev, language: e.target.value }))}
                            className="w-full glass h-12 px-4 text-sm bg-white/5 dark:bg-surface-900/50 border border-white/10 dark:border-white/5 rounded-xl focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                          >
                            <option value="en">English</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                          </select>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Billing Settings */}
              {activeTab === 'billing' && (
                <div className="space-y-6">
                  <div className="glass p-6 rounded-xl">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-sm font-medium text-surface-500">Current Plan</p>
                        <p className="text-2xl font-bold text-surface-900 dark:text-surface-100">{billingInfo.plan}</p>
                      </div>
                      <Badge variant="success" className="glass text-sm px-3 py-1">Active</Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div className="p-4 glass rounded-xl">
                        <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">$29</p>
                        <p className="text-sm text-surface-500">/month</p>
                      </div>
                      <div className="p-4 glass rounded-xl">
                        <p className="text-sm font-medium text-surface-900 dark:text-surface-100">Next Billing</p>
                        <p className="text-lg font-semibold text-surface-900 dark:text-surface-100">{billingInfo.nextBilling}</p>
                      </div>
                      <div className="p-4 glass rounded-xl">
                        <p className="text-sm font-medium text-surface-900 dark:text-surface-100">Payment Method</p>
                        <p className="text-lg font-semibold text-surface-900 dark:text-surface-100">•••• {billingInfo.cardLast4}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="secondary" className="glass h-14">Update Payment Method</Button>
                    <Button variant="ghost" className="glass h-14">View Billing History</Button>
                    <Button variant="ghost" className="glass h-14">Download Invoices</Button>
                    <Button variant="ghost" className="glass h-14">Manage Subscription</Button>
                  </div>
                </div>
              )}

              {/* Privacy Settings */}
              {activeTab === 'privacy' && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-surface-900 dark:text-surface-100 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-primary-500" /> Data & Privacy
                    </h4>
                    <div className="space-y-3">
                      {[
                        { key: 'profileVisibility', label: 'Profile Visibility', desc: 'Control who can see your profile and skills', type: 'select' as const, options: ['Public', 'Connections Only', 'Private'] },
                        { key: 'dataSharing', label: 'Data Sharing', desc: 'Allow anonymized data to improve matching algorithms', type: 'toggle' as const },
                        { key: 'analytics', label: 'Analytics Tracking', desc: 'Help us improve with usage analytics', type: 'toggle' as const },
                        { key: 'marketing', label: 'Marketing Emails', desc: 'Receive product updates and tips', type: 'toggle' as const },
                      ].map((item, index) => (
                        <motion.div
                          key={item.key}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + index * 0.05 }}
                          className="glass p-4 rounded-xl"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <p className="font-medium text-surface-900 dark:text-surface-100">{item.label}</p>
                              <p className="text-xs text-surface-500 mt-0.5">{item.desc}</p>
                            </div>
                            {item.type === 'toggle' ? (
                              <Switch
                                checked={Boolean(privacySettings[item.key as keyof typeof privacySettings])}
                                onCheckedChange={() => togglePrivacy(item.key as keyof typeof privacySettings)}
                              />
                            ) : (
                              <select
                                defaultValue={String(privacySettings[item.key as keyof typeof privacySettings]).toLowerCase()}
                                onChange={(e) => setPrivacySettings(prev => ({ ...prev, [item.key]: e.target.value }))}
                                className="glass h-10 px-3 text-sm bg-white/5 dark:bg-surface-900/50 border border-white/10 dark:border-white/5 rounded-lg focus:border-primary-500/50"
                              >
                                {item.options!.map(opt => (
                                  <option key={opt} value={opt.toLowerCase()}>{opt}</option>
                                ))}
                              </select>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-white/10 space-y-3">
                    <Button variant="secondary" className="glass w-full justify-start gap-2">
                      <Save className="w-4 h-4" /> Export My Data
                    </Button>
                    <Button variant="ghost" className="glass w-full justify-start gap-2 text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" /> Delete All Data
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Danger Zone */}
      <motion.div
        ref={dangerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass border border-red-500/20"
      >
        <CardHeader className="p-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <CardTitle className="text-red-900 dark:text-red-100">Danger Zone</CardTitle>
              <CardDescription>Irreversible and destructive actions</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-0 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-surface-900 dark:text-surface-100">Delete Account</h4>
              <p className="text-sm text-surface-500 mt-0.5">Permanently delete your account and all associated data. This action cannot be undone.</p>
            </div>
            <Button variant="danger" className="glass">Delete Account</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-surface-900 dark:text-surface-100">Revoke All Sessions</h4>
              <p className="text-sm text-surface-500 mt-0.5">Sign out from all devices and revoke all active sessions.</p>
            </div>
            <Button variant="secondary" className="glass">Revoke Sessions</Button>
          </div>
        </CardContent>
      </motion.div>

      {/* Logout */}
      <motion.div
        ref={logoutRef}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass"
      >
        <CardContent className="p-6">
          <Button variant="ghost" className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50/50 dark:hover:bg-red-900/10" style={{ height: '56px' }}>
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
            <span className="text-xs text-surface-500 ml-auto">Ends current session</span>
          </Button>
        </CardContent>
      </motion.div>
    </div>
  );
}