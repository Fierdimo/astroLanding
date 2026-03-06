import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavLink {
  key: string;
  href: string;
  label: string;
}

interface LocaleOption {
  locale: string;
  label: string;
  href: string;
}

interface MobileNavProps {
  locale: string;
  links: NavLink[];
  locales: LocaleOption[];
  bookLabel: string;
  bookHref: string;
}

export default function MobileNav({ links, locales, bookLabel, bookHref }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      {/* Hamburger button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Apri menu"
        aria-expanded={open}
        className="flex flex-col items-center justify-center gap-1.5 p-2 text-brand-white"
      >
        <span className="block h-px w-6 bg-current transition-transform" />
        <span className="block h-px w-6 bg-current" />
        <span className="block h-px w-4 bg-current transition-transform self-start" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-brand-deep/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            {/* Drawer */}
            <motion.aside
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col bg-brand-deep px-6 py-8 shadow-2xl"
              aria-modal="true"
              role="dialog"
            >
              {/* Close */}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Chiudi menu"
                className="mb-8 self-end p-1 text-brand-white/70 hover:text-brand-accent transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {/* Nav links */}
              <nav>
                <ul className="space-y-1">
                  {links.map(({ href, label }, i) => (
                    <motion.li
                      key={href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.06 }}
                    >
                      <a
                        href={href}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg px-3 py-3 text-sm font-medium uppercase tracking-widest text-brand-white/80 transition-colors hover:bg-brand-white/5 hover:text-brand-accent"
                      >
                        {label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Divider */}
              <div className="my-6 h-px bg-brand-white/10" />

              {/* Locale switcher */}
              <ul className="flex flex-wrap gap-2">
                {locales.map(({ locale, label, href }) => (
                  <li key={locale}>
                    <a
                      href={href}
                      className="rounded-full border border-brand-white/20 px-3 py-1 text-xs uppercase tracking-widest text-brand-white/60 transition-colors hover:border-brand-accent hover:text-brand-accent"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Book CTA */}
              <div className="mt-auto pt-6">
                <a
                  href={bookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-full bg-brand-accent px-6 py-3 text-center text-sm font-semibold uppercase tracking-widest text-brand-deep transition-opacity hover:opacity-90"
                >
                  {bookLabel}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
