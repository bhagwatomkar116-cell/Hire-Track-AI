import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, LayoutDashboard, User, FileText, Briefcase, Target, Settings, BarChart, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';
import { Avatar } from '../ui/Avatar';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, description: 'Overview & analytics' },
  { name: 'Profile', href: '/profile', icon: User, description: 'Your professional profile' },
  { name: 'Resume', href: '/resume', icon: FileText, description: 'Manage your resume' },
  { name: 'Jobs', href: '/jobs', icon: Briefcase, description: 'Browse job listings' },
  { name: 'Skill Match', href: '/match', icon: Target, description: 'Analyze job fit' },
  { name: 'Analytics', href: '/analytics', icon: BarChart, description: 'Career insights' },
];

const bottomNavigation = [
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Help', href: '/help', icon: HelpCircle },
];

export function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const location = useLocation();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <AnimatePresence>
      <motion.aside
        className={cn('sidebar', isOpen && 'sidebar-open')}
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        exit={{ x: -280 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        aria-label="Sidebar navigation"
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-surface-200">
            <Link to="/dashboard" className="flex items-center gap-3" aria-label="HireTrack AI Home">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span className="font-semibold text-lg text-surface-900">HireTrack AI</span>
            </Link>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Main navigation">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href));
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={item.href}
                    onClick={onClose}
                    className={cn(
                      'group flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 relative overflow-hidden',
                      isActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                    onMouseEnter={() => setHoveredItem(item.name)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <div className={cn('flex-shrink-0 w-5 h-5 flex items-center justify-center transition-transform duration-200 group-hover:scale-110', isActive && 'text-primary-600')}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate">{item.name}</p>
                      <p className="text-xs text-surface-500 truncate">{item.description}</p>
                    </div>
                    {isActive && (
                      <motion.div
                        layoutId="active-indicator"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="absolute left-0 top-0 bottom-0 w-1 bg-primary-600 rounded-r-lg"
                      />
                    )}
                    {hoveredItem === item.name && !isActive && (
                      <ChevronRight className="w-4 h-4 text-surface-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="p-3 border-t border-surface-200 space-y-1">
            {bottomNavigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-surface-200">
              <div className="flex items-center gap-3 px-3 py-2">
                <Avatar name="John Doe" size="md" status="online" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-surface-900 truncate">John Doe</p>
                  <p className="text-xs text-surface-500 truncate">Software Engineer</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="lg:hidden absolute top-4 right-4 p-2 rounded-lg text-surface-500 hover:bg-surface-100 transition-colors"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </motion.aside>

      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}