import { Trash2 } from 'lucide-react';

export default function ScheduledPost() {
  return (
    <div className="lg:col-span-12 bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row relative">
      <div className="md:w-1/2 p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <span className="px-3 py-1 bg-tertiary-container/30 text-tertiary font-black text-[10px] uppercase tracking-tighter rounded-md">
              Next Scheduled
            </span>
            <span className="text-on-surface-variant text-sm font-medium">Today at 4:30 PM</span>
          </div>
          <h3 className="font-headline text-2xl font-black mb-4 leading-tight">
            "5 Ways to Scale Your SaaS Growth in 2024"
          </h3>
          <p className="text-on-surface-variant line-clamp-2 mb-6">
            Explore the latest strategies in digital marketing and how automation is changing the game for small businesses...
          </p>
          <div className="flex gap-4 mb-8">
            <div className="flex flex-col">
              <span className="text-3xl font-black text-on-surface tabular-nums">02:44</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Hrs : Mins</span>
            </div>
            <div className="w-px bg-outline-variant/20 h-10 self-center"></div>
            <div className="flex flex-col justify-center">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-black border-2 border-white flex items-center justify-center text-[8px] text-white">X</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-400 to-purple-600 border-2 border-white flex items-center justify-center text-[8px] text-white">IG</div>
                <div className="w-6 h-6 rounded-full bg-[#0077B5] border-2 border-white flex items-center justify-center text-[8px] text-white">IN</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex-1 py-3 bg-surface-container-high rounded-xl font-bold text-on-surface hover:bg-surface-container-highest transition-colors">
            Edit Content
          </button>
          <button className="p-3 bg-surface-container-high rounded-xl text-on-surface hover:bg-surface-container-highest transition-colors">
            <Trash2 size={20} />
          </button>
        </div>
      </div>
      <div className="md:w-1/2 h-64 md:h-auto overflow-hidden relative">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs2FO64obKRhxFi8AdfjZLpF0oXwoSpxi1z-MN-eTXe0Ly0Fts_6-KzMYq_wzLMG4H6M0maRGg3wZgp8AOKq-8y5K1VtbAQAP94hfIF0K0A6YK5Ebd676EHvPGbMYCSeD5eaj21_3ZQ1KALp88-j3kTWsrKNlv0-XhtkpidnZBk9QjVzB22DEPpPV45Nj38IFgywaNcxZBCdoD6GsTD6ioeUzprCY5yXSoro8nXqGKuMiWSNkZm2cQs6aMrE7KVXm-hRaEskcph8"
          alt="Post preview"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 text-white text-xs font-bold">
          Image Preview
        </div>
      </div>
    </div>
  );
}
