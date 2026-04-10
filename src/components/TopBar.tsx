import { Search, Bell, Menu } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="flex items-center justify-between px-6 py-4 w-full sticky top-0 z-50 bg-surface/80 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 hover:bg-surface-container-low rounded-full transition-colors">
          <Menu size={24} className="text-on-surface" />
        </button>
        <h1 className="font-headline text-xl font-bold tracking-tighter text-primary md:hidden">Mulsocial</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant/15">
          <Search size={16} className="text-on-surface-variant mr-2" />
          <input
            type="text"
            placeholder="Search analytics..."
            className="bg-transparent border-none outline-none text-sm w-48 focus:ring-0"
          />
        </div>
        
        <button className="p-2 hover:bg-surface-container-low transition-colors rounded-full relative">
          <Bell size={20} className="text-on-surface" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
        </button>

        <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv9zuobJcBo-Nv2lw8_f5rCWWdRDhJh4we9c9b94PGlxwIrowlBclhIrGvzcFpEQZ0oYjnqbURGUBHkLUg3-ts2uzoMnD-VAYi4mYgpLzWeSW4_5Ct2EJHPak0vV9n-Y0YvwcCXKcU477i7U5XXN4B3budWIwR8Jx3JZT5xmqueheqDSlbDhQxsoRhNHtUMh0m2ZPljvHJskna66_jYJWz-Vnm3PtEZRero4yzgAeaajDj4Nj7uxr7ydgLIpPGPUOya2-_cJR6Vnc"
            alt="User profile"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
