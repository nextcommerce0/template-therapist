'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Como funciona a primeira sessão?',
    a: 'A primeira sessão é uma entrevista inicial onde busco conhecer sua história, suas queixas principais e alinhar como funcionará o processo terapêutico.',
  },
  {
    q: 'Qual a duração e frequência das sessões?',
    a: 'As sessões são individuais, duram 50 minutos e geralmente ocorrem de forma semanal para garantir a evolução do processo.',
  },
  {
    q: 'Vocês atendem convênio médico?',
    a: 'Trabalho exclusivamente com atendimento particular, mas emito recibos e notas fiscais para que você solicite o reembolso integral ou parcial junto ao seu plano.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#F4F4F5] py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#1F2937] sm:text-4xl">
            Dúvidas Frequentes
          </h2>
          <p className="mt-4 text-base leading-7 text-[#1F2937]/70 sm:text-lg">
            Algumas respostas para as perguntas mais comuns antes de iniciar o
            acompanhamento.
          </p>
        </div>

        <div className="mt-10 space-y-4 sm:mt-12">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const contentId = `faq-content-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-[#7C3AED]/10 bg-[#FFFFFF] shadow-sm"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#7C3AED]/5 sm:px-6 sm:py-5"
                >
                  <span className="pr-2 text-sm font-semibold leading-6 text-[#1F2937] sm:text-base">
                    {faq.q}
                  </span>

                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/10 text-lg font-bold text-[#7C3AED]"
                    aria-hidden="true"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={contentId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-[#F4F4F5] px-5 pb-5 pt-3 text-sm leading-7 text-[#1F2937]/75 sm:px-6 sm:text-[15px]"
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}