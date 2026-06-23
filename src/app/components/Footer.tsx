export default function Footer() {
  return (
    <footer className="border-t border-[#7C3AED]/10 bg-[#F4F4F5] py-8 text-sm text-[#1F2937]/65 sm:py-10 md:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:items-start md:text-left lg:px-8">
        <div>
          <p className="text-base font-semibold text-[#1F2937] sm:text-lg">
            Dr. Alex Silva — Psicólogo Clínico
          </p>
          <p className="mt-2 text-sm leading-6 text-[#1F2937]/65">
            CRP: 00/00000 | Todos os direitos reservados ©{' '}
            {new Date().getFullYear()} | Desenvolvido por <a
            href="https://nextcommerce.com.br/"
            className="transition-colors hover:text-[#7C3AED] hover:underline"
          > Next Commerce </a>
          </p>
        </div>

        <nav className="flex flex-col items-center gap-3 text-sm sm:flex-row sm:gap-6 md:items-end">
          <a
            href="#"
            className="transition-colors hover:text-[#7C3AED] hover:underline"
          >
            Políticas de Privacidade
          </a>
          <a
            href="#"
            className="transition-colors hover:text-[#7C3AED] hover:underline"
          >
            Termos de Uso
          </a>
        </nav>
      </div>
    </footer>
  );
}