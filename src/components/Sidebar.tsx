import { LayoutDashboard, SquarePen, CalendarDays, BarChart3, Database } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: SquarePen, label: 'Composer' },
    { icon: CalendarDays, label: 'Calendar' },
    { icon: BarChart3, label: 'Analytics' },
  ];

  return (
    <aside className="hidden md:flex flex-col h-screen p-4 gap-2 bg-surface-container-low w-64 sticky top-0">
      <div className="flex items-center gap-3 px-2 py-4 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg">
          <Database size={24} fill="currentColor" />
        </div>
        <div>
          <h2 className="font-headline text-lg font-bold text-on-surface leading-tight">Mulsocial</h2>
          <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">Marketing Workspace</p>
        </div>
      </div>
      
      <nav className="space-y-1">
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ease-in-out ${
              item.active
                ? 'text-primary bg-surface-container-lowest shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container-lowest/50'
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="mt-auto p-4 bg-surface-container-highest/30 rounded-xl">
        <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold mb-2">Plan Usage</p>
        <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
          <div className="h-full bg-primary w-3/4"></div>
        </div>
        <p className="text-xs mt-2 text-on-surface font-medium">750 / 1000 Posts</p>
      </div>
    </aside>
  );
}
