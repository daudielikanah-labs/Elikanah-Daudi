import { Home, PlusCircle, Calendar, BarChart2 } from 'lucide-react';

export default function BottomNav() {
  const navItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: PlusCircle, label: 'Post' },
    { icon: Calendar, label: 'Events' },
    { icon: BarChart2, label: 'Data' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 md:hidden glass-nav rounded-t-2xl shadow-[0_-4px_20px_0_rgba(0,0,0,0.05)] border-t border-outline-variant/15">
      {navItems.map((item) => (
        <a
          key={item.label}
          href="#"
          className={`flex flex-col items-center transition-all ${
            item.active ? 'text-primary scale-110' : 'text-on-surface-variant'
          }`}
        >
          <item.icon size={24} fill={item.active ? 'currentColor' : 'none'} />
          <span className="font-body text-[10px] uppercase tracking-widest mt-1 font-semibold">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
