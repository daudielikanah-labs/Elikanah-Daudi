import { MoreHorizontal } from 'lucide-react';

export default function PerformanceChart() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = [40, 65, 85, 55, 70, 95, 50];

  return (
    <div className="lg:col-span-8 bg-surface-container-lowest rounded-3xl p-8 shadow-sm group">
      <div className="flex items-center justify-between mb-8">
        <h3 className="font-headline text-xl font-bold">Performance Overview</h3>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-surface-container-low rounded-full text-xs font-semibold text-on-surface-variant">Last 7 Days</span>
          <button className="p-1 hover:bg-surface-container-low rounded-full transition-colors">
            <MoreHorizontal size={20} className="text-on-surface-variant" />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-end">
        <div className="flex-1 w-full space-y-4">
          <div className="flex items-end gap-2 h-48">
            {data.map((height, i) => (
              <div
                key={days[i]}
                className={`flex-1 rounded-t-lg transition-all duration-300 ${
                  height > 80 ? 'bg-primary' : 'bg-surface-container-low hover:bg-primary-container'
                }`}
                style={{ height: `${height}%` }}
              ></div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">
            {days.map(day => <span key={day}>{day}</span>)}
          </div>
        </div>

        <div className="w-full md:w-56 space-y-6">
          <div className="p-4 rounded-2xl bg-primary-container/20 border border-primary/5">
            <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Total Reach</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-on-surface tracking-tight">124.8k</span>
              <span className="text-xs font-bold text-secondary">+12%</span>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-secondary-container/20 border border-secondary/5">
            <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">Engagements</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-on-surface tracking-tight">8.2k</span>
              <span className="text-xs font-bold text-secondary">+5.4%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
