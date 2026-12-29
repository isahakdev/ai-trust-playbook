import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Trust Playbook | এআই আস্থার প্লেবুক',
  description:
    "A builder's field manual for AI trust and security, based on the AI updates of 28–29 December 2026 — signals, a prompt clarity lab, a trust checklist and an incident playbook, with sources and dates. ২৮–২৯ ডিসেম্বর ২০২৬-এর এআই আপডেটের ভিত্তিতে আস্থা ও নিরাপত্তার ফিল্ড ম্যানুয়াল।",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
