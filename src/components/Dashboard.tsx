import { PlusCircle } from 'lucide-react';
import PerformanceChart from './PerformanceChart';
import ChannelList from './ChannelList';
import ScheduledPost from './ScheduledPost';
import { motion } from 'motion/react';

export default function Dashboard() {
  return (
    <div className="p-6 md:p-10 space-y-10 max-w-7xl mx-auto w-full">
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h2 className="font-headline text-3xl font-extrabold tracking-tight text-on-surface">Good Morning, Elikanah</h2>
          <p className="text-on-surface-variant mt-1 text-lg">Your curated digital landscape is looking vibrant today.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-dim text-on-primary px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all duration-150">
          <PlusCircle size={20} fill="currentColor" className="text-primary-container" />
          <span>Create Post</span>
        </button>
      </motion.div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <PerformanceChart />
        <ChannelList />
        <ScheduledPost />
      </div>

      {/* Footer spacing for bottom nav */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
}
