import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { COMPANY_INFO } from '../constants';
import { hasReviews } from '../lib/reviews';
import { whatsappLink } from '../lib/whatsapp';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';

const NAV_LINKS: { label: string; path: string; section?: string }[] = [
  { label: 'Início', path: '/' },
  { label: 'Ingressos', path: '/ingressos' },
  ...(hasReviews ? [{ label: 'Avaliações', path: '/', section: 'avaliacoes' }] : []),
  { label: 'Monte seu roteiro', path: '/', section: 'roteiro' },
];

const WHATSAPP = whatsappLink('Olá, vim pelo site da AquiTchê e gostaria de saber mais sobre os ingressos!');

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, key } = useLocation();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const isActive = (link: (typeof NAV_LINKS)[number]) =>
    !link.section && (link.path === '/' ? pathname === '/' : pathname.startsWith(link.path));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [key]);

  // Com o menu aberto no celular: trava a página atrás, fecha no Esc e leva o foco para dentro.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggle.current?.focus();
    };
    document.documentElement.style.overflow = 'hidden';
    panel.current?.querySelector('a')?.focus({ preventScroll: true });
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || isOpen ? 'border-line bg-ground' : 'border-transparent'
      }`}
    >
      <div className="shell relative z-10 flex h-[var(--header)] items-center justify-between gap-6">
        <Link to="/" aria-label="AquiTchê Turismo, página inicial" className="group">
          <Logo className="h-[50px] md:h-[60px]" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 whitespace-nowrap lg:flex xl:gap-9">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              state={link.section ? { section: link.section } : undefined}
              aria-current={isActive(link) ? 'page' : undefined}
              className="relative py-3 text-[16px] font-medium"
            >
              <span className="roll">
                <span data-text={link.label}>{link.label}</span>
              </span>
              {isActive(link) && (
                <motion.span layoutId="nav-mark" className="absolute inset-x-0 bottom-0.5 mx-auto h-[7px] w-[7px] bg-ember" style={{ rotate: 45 }} />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={COMPANY_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Siga-nos no Instagram"
            className="grid h-12 w-12 place-items-center rounded-full text-ink transition-colors hover:text-ember-light"
          >
            <Instagram size={24} aria-hidden="true" />
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-line hidden !min-h-[46px] !px-5 !py-2 md:inline-flex">
            <WhatsAppIcon size={18} />
            WhatsApp
          </a>
          <button
            ref={toggle}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="menu-celular"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            className="grid h-12 w-12 place-items-center rounded-full border border-line text-ink lg:hidden"
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panel}
            id="menu-celular"
            className="fixed inset-0 flex flex-col justify-between gap-8 overflow-y-auto bg-ground px-6 pb-10 pt-[calc(var(--header)+28px)] lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 36px)' }}
            animate={{ clipPath: 'circle(150% at 92% 36px)' }}
            exit={{ clipPath: 'circle(0% at 92% 36px)' }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.2, 1] }}
          >
            <nav aria-label="Menu do celular" className="flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ x: 40 }}
                  animate={{ x: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <Link
                    to={link.path}
                    state={link.section ? { section: link.section } : undefined}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive(link) ? 'page' : undefined}
                    className="flex items-center gap-4 border-b border-line py-5 font-display text-[34px] font-medium leading-tight"
                  >
                    {link.label}
                    {isActive(link) && <span className="diamond" aria-hidden="true" />}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-ember w-full">
              <WhatsAppIcon />
              {COMPANY_INFO.whatsappDisplay}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
