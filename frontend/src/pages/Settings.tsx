import { motion } from 'framer-motion';
import { Bell, Lock, User, Globe, CreditCard, Shield, LogOut } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Switch } from './Settings/Switch';
import { cn } from '../lib/utils';

interface Field {
  label: string;
  type: 'text' | 'email' | 'tel' | 'password' | 'select';
  value: string;
  options?: string[];
}

interface Section {
  key: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  fields: Field[];
}

export function Settings() {
  const sections: Section[] = [
    {
      key: 'profile',
      title: 'Profile Settings',
      icon: User,
      description: 'Manage your personal information and visibility',
      fields: [
        { label: 'Full Name', type: 'text', value: 'John Doe' },
        { label: 'Email', type: 'email', value: 'john@example.com' },
        { label: 'Phone', type: 'tel', value: '+1 (555) 123-4567' },
        { label: 'Location', type: 'text', value: 'San Francisco, CA' },
      ],
    },
    {
      key: 'notifications',
      title: 'Notifications',
      icon: Bell,
      description: 'Configure how you receive job alerts',
      fields: [],
    },
    {
      key: 'security',
      title: 'Security',
      icon: Lock,
      description: 'Manage your password and 2FA settings',
      fields: [
        { label: 'Current Password', type: 'password', value: '' },
        { label: 'New Password', type: 'password', value: '' },
        { label: 'Confirm Password', type: 'password', value: '' },
      ],
    },
    {
      key: 'appearance',
      title: 'Appearance',
      icon: Globe,
      description: 'Customize your dashboard look and feel',
      fields: [
        { label: 'Theme', type: 'select', options: ['Light', 'Dark'], value: 'Light' },
        { label: 'Language', type: 'select', options: ['English', 'Spanish', 'French'], value: 'English' },
      ],
    },
    {
      key: 'billing',
      title: 'Billing',
      icon: CreditCard,
      description: 'Manage your subscription and payment methods',
      fields: [],
    },
    {
      key: 'privacy',
      title: 'Privacy & Data',
      icon: Shield,
      description: 'Control your data sharing and preferences',
      fields: [],
    },
  ];

  const notificationSettings = {
    email: true,
    push: false,
    sms: false,
    weeklyDigest: true,
 jobs: true,
 applications: true,
 interviews: false,
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Settings</h1>
          <p className="text-surface-500 mt-1">Manage your account and preferences</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {sections.map((section, index) => (
          <motion.div
            key={section.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', {
                    'bg-blue-100 text-blue-600': section.key === 'profile',
                    'bg-amber-100 text-amber-600': section.key === 'notifications',
                    'bg-red-100 text-red-600': section.key === 'security',
                    'bg-green-100 text-green-600': section.key === 'appearance',
                    'bg-purple-100 text-purple-600': section.key === 'billing',
                    'bg-cyan-100 text-cyan-600': section.key === 'privacy',
                  })}>
                    <section.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle>{section.title}</CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-6">
                {section.fields.length > 0 ? (
                  <div className="space-y-4">
                    {section.fields.map((field) => (
                      <div key={field.label} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <label className="text-sm font-medium text-surface-700 py-2">
                          {field.label}
                        </label>
                        <div className="md:col-span-2">
                          <div>
                            {field.type === 'select' && field.options ? (
                              <select
                                className="w-full bg-surface-50 border border-surface-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                              >
                                {field.options.map((option) => (
                                  <option key={option} value={option.toLowerCase()}>
                                    {option}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <Input type={field.type} placeholder={field.label} className="mt-1" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-surface-500">
                    <Lock className="w-12 h-12 mx-auto mb-3 text-surface-300" />
                    <p className="text-sm">Settings coming soon</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Notification Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose how you want to be notified</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-surface-700">Notification Types</h4>
                <div className="space-y-3">
                  <NotificationItem
                    label="Email Notifications"
                    description="Receive job alerts via email"
                    enabled={notificationSettings.email}
                    onToggle={() => {}}
                  />
                  <NotificationItem
                    label="Push Notifications"
                    description="Get real-time browser notifications"
                    enabled={notificationSettings.push}
                    onToggle={() => {}}
                  />
                  <NotificationItem
                    label="SMS Notifications"
                    description="Receive text message alerts"
                    enabled={notificationSettings.sms}
                    onToggle={() => {}}
                  />
                  <NotificationItem
                    label="Weekly Digest"
                    description="Send a weekly summary of your activity"
                    enabled={notificationSettings.weeklyDigest}
                    onToggle={() => {}}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-surface-700">Event Types</h4>
                <div className="space-y-3">
                  <NotificationItem
                    label="New Job Matches"
                    description="Get notified when new relevant jobs are posted"
                    enabled={notificationSettings.jobs}
                    onToggle={() => {}}
                  />
                  <NotificationItem
                    label="Application Status Updates"
                    description="Get updates when your applications change status"
                    enabled={notificationSettings.applications}
                    onToggle={() => {}}
                  />
                  <NotificationItem
                    label="Interview Reminders"
                    description="Get reminded about upcoming interviews"
                    enabled={notificationSettings.interviews}
                    onToggle={() => {}}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-red-900">Danger Zone</CardTitle>
                <CardDescription>Irreversible and destructive actions</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-red-900">Delete Account</h4>
                <p className="text-xs text-red-600 mt-0.5">Permanently delete your account and all data</p>
              </div>
              <Button variant="danger" size="sm">Delete Account</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Logout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card>
          <CardContent className="pt-6">
            <Button variant="ghost" className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function NotificationItem({
  label,
  description,
  enabled,
  onToggle,
}: {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <p className="text-sm font-medium text-surface-900">{label}</p>
        <p className="text-xs text-surface-500">{description}</p>
      </div>
      <Switch checked={enabled} onCheckedChange={onToggle} />
    </div>
  );
}