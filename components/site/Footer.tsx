import Link from 'next/link';
import Image from 'next/image';
import { FOOTER } from '@/lib/content';
import { Linkedin, Facebook, Twitter, Instagram, Youtube, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr_.8fr]">
        <div>
          <Image src="/logo-dark-v2.png" alt="BudgetBridge" width={170} height={37} className="h-[37px] w-auto" />
          <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-white/60">BudgetBridge® is the financial operating system for modern-day finance teams. It consolidates data from every financial and operational source into one governed source of truth, and connects that data to the AI tools your team already uses. Finance teams can stay in Excel, and every number stays governed and AI-ready.</p>
        </div>
        {Object.entries(FOOTER).map(([t, items]) => (
          <div key={t}>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-[.12em] text-white/90">{t}</h3>
            <ul className="space-y-2.5">{items.map(([l, h]) => <li key={h + l}><Link href={h} className="text-[13px] text-white/60 transition hover:text-white">{l}</Link></li>)}</ul>
          </div>
        ))}
        <div>
          <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-[.12em] text-white/90">Follow us</h3>
          <div className="flex flex-wrap gap-2">
            {[Linkedin, Facebook, Twitter, Instagram, Globe, Youtube].map((I, i) => <a key={i} href="#" aria-label="social" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-pink hover:text-pink"><I size={15} /></a>)}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-[12px] text-white/45">© {new Date().getFullYear()} BudgetBridge. All rights reserved.</div>
    </footer>
  );
}
