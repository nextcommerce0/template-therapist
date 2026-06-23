'use client';

import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#7C3AED]/10 bg-[#F4F4F5]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <span className="text-xl font-bold tracking-tight text-[#1F2937]">
          Dr. Alex Silva<span className="text-[#7C3AED]">.</span>
        </span>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#1F2937]/80 md:flex">
          <a href="#inicio" className="transition-colors hover:text-[#7C3AED]">
            Início
          </a>
          <a href="#sobre" className="transition-colors hover:text-[#7C3AED]">
            Sobre
          </a>
          <a href="#faq" className="transition-colors hover:text-[#7C3AED]">
            Dúvidas
          </a>
          <a href="#localizacao" className="transition-colors hover:text-[#7C3AED]">
            Contato
          </a>
          <a
            href="https://wa.me/5500000000000?text=Olá%2C%20gostaria%20de%20agendar%20uma%20consulta."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#059669] px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-md transition-all hover:bg-[#047857]"
          >
            AGENDAR CONSULTA
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-[#1F2937] md:hidden"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="flex flex-col space-y-3 border-b border-[#7C3AED]/10 bg-[#F4F4F5] px-4 py-4 md:hidden">
          <a
            href="#inicio"
            onClick={() => setIsOpen(false)}
            className="py-2 text-[#1F2937]"
          >
            Início
          </a>
          <a
            href="#sobre"
            onClick={() => setIsOpen(false)}
            className="py-2 text-[#1F2937]"
          >
            Sobre
          </a>
          <a
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="py-2 text-[#1F2937]"
          >
            Dúvidas
          </a>
          <a
            href="#localizacao"
            onClick={() => setIsOpen(false)}
            className="py-2 text-[#1F2937]"
          >
            Contato
          </a>
          <a
            href="https://wa.me/5500000000000?text=Olá%2C%20gostaria%20de%20agendar%20uma%20consulta."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#059669] py-3 text-center font-semibold text-white"
          >
            Fale no WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}