import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'BudgetBridge: The Finance Platform Built Around Your Team', template: '%s | BudgetBridge' },
  description: 'Ready-made solutions, tailored apps and AI agents on BridgeOS: one governed foundation for your numbers.',
  icons: { icon: '/icon-v2.png' },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
