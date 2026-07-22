'use client';

import Link from 'next/link';
import { Hexagon, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--surface-2)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="container-max py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--gold)] flex items-center justify-center">
                <Hexagon size={20} className="text-white" strokeWidth={2.5} />
              </div>
              <div>
                <span className="font-bold text-lg leading-none">EVANSHI</span>
                <span className="block text-[10px] text-muted tracking-[0.2em] uppercase">
                  Solution
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted">
              Empowering the next generation of tech leaders through world-class
              training and mentorship.
            </p>
          </div>
          {[
            {
              title: 'Programs',
              links: [
                'Student Training',
                'Internships',
                'Workshops',
                'Certifications',
              ],
            },
            {
              title: 'Company',
              links: ['About', 'Team', 'Careers', 'Contact'],
            },
            {
              title: 'Resources',
              links: ['Blog', 'FAQ', 'Community', 'Newsletter'],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted mb-4">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-muted hover:text-[var(--accent)] transition-colors flex items-center gap-1 group"
                    >
                      {link}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <p className="text-xs text-muted">
            © 2025 EVANSHI Solution. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-xs text-muted hover:text-[var(--accent)] transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="text-xs text-muted hover:text-[var(--accent)] transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
