'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Close, Menu } from '@/components/icons';

const links = [
  { href: '/', label: 'The model' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/housing-stats', label: 'Housing data' },
  { href: '/about', label: 'About' },
  { href: '/whitepaper', label: 'Whitepaper' },
  { href: '/find-us', label: 'Contact' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu on route change for reliability
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // A native modal contains keyboard focus and makes the page behind it inert.
  useEffect(() => {
    if (!isOpen) return;
    const menu = menuRef.current;
    const trigger = triggerRef.current;
    menu?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => { if (desktop.matches) setIsOpen(false); };
    desktop.addEventListener('change', onResize);
    return () => {
      menu?.close();
      trigger?.focus();
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', onResize);
    };
  }, [isOpen]);

  return (
    <nav
      aria-label="Main navigation"
      className={`sticky top-0 z-50 bg-off/60 backdrop-blur-md backdrop-saturate-150 transition-[box-shadow,background-color,border-color] duration-200 border-b supports-[padding:env(safe-area-inset-top)]:pt-[env(safe-area-inset-top)] ${
        scrolled ? 'border-ink-200 bg-off/90 shadow-[0_2px_20px_rgba(35,30,35,0.06)]' : 'border-transparent'
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-[15px] flex items-center gap-8">
        <Link href="/" className="flex min-h-11 items-center shrink-0" title="Fair Squares — home">
          <Image
            src="/images/logo-charcoal.png"
            alt="Fair Squares"
            width={330}
            height={86}
            className="h-[40px] w-auto"
            priority
          />
        </Link>

        <div className="hidden lg:flex gap-[26px] ml-3">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center text-[15px] font-semibold whitespace-nowrap transition-colors ${
                pathname === href ? 'text-teal-700 underline underline-offset-8' : 'text-ink-700 hover:text-teal-700'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="ml-auto hidden lg:flex items-center gap-4">
          <a
            href="https://proto.fair-squares.nl/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-[15px] font-bold text-white bg-teal-700 shadow-[0_8px_20px_rgba(57,166,163,0.22)] transition-[background-color,transform] duration-150 hover:bg-teal-800 hover:-translate-y-px whitespace-nowrap"
          >
            Try the demo
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Hamburger Menu Button */}
        <button
          type="button"
          ref={triggerRef}
          className="lg:hidden ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink hover:bg-mint"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open navigation"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <Close className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <dialog
          ref={menuRef}
          id="mobile-menu"
          aria-label="Mobile navigation"
          onCancel={(event) => { event.preventDefault(); setIsOpen(false); }}
          onClick={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}
          className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 backdrop:bg-ink/30"
        >
          <div
            className="max-h-dvh overflow-y-auto overscroll-contain bg-off pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] shadow-lg border-b border-ink-200"
          >
            <div className="flex items-center justify-between px-5 sm:px-8 py-[15px]">
              <Image src="/images/logo-charcoal.png" alt="Fair Squares" width={330} height={86} className="h-10 w-auto" />
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Close navigation" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink hover:bg-mint">
                <Close className="w-6 h-6" />
              </button>
            </div>
            <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-4 flex flex-col gap-1">
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  className={`min-h-11 px-3 py-2.5 rounded-lg font-semibold hover:bg-teal-50 hover:text-teal-700 ${pathname === href ? 'bg-mint text-teal-700' : 'text-ink-700'}`}
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <a
                href="https://proto.fair-squares.nl/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 min-h-11 px-5 py-3 rounded-full font-bold text-white bg-teal-700 hover:bg-teal-800"
                onClick={() => setIsOpen(false)}
              >
                Try the demo
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </dialog>
      )}
    </nav>
  );
}
