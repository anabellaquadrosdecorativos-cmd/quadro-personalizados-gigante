import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { href: '#personalizados', label: 'Personalizados' },
  { href: '#galeria-pronta', label: 'Galeria Pronta' },
  { href: '#servicos-arte', label: 'Serviços de Arte' },
  { href: '#medidas', label: 'Tamanhos e Preços' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const orderUrl = buildWhatsAppUrl(
    'Olá! Gostaria de encomendar um quadro gigante com Borda Infinita.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E3DC] bg-[#F8F7F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#inicio"
          className="font-serif text-xl font-semibold tracking-tight text-[#171717] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
        >
          Quadros Gigantes
        </a>

        {/* Zone 2: 4 clean single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#525252]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#F8F7F4] whitespace-nowrap shrink-0 transition-colors hover:bg-[#157A3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Encomendar</span>
          </a>
        </div>

        {/* Mobile / tablet menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex lg:hidden h-11 w-11 items-center justify-center text-[#171717] transition-colors hover:bg-[#ECEAE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="border-t border-[#E5E3DC] bg-[#F8F7F4] px-6 py-5 lg:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#171717] border-b border-[#ECEAE4]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 bg-[#171717] px-5 py-3.5 text-sm font-medium text-[#F8F7F4] transition-colors hover:bg-[#157A3F]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Encomendar no WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
