export default function Cta() {
  return (
    <section className="bg-[#7C3AED] px-4 py-14 text-center text-white sm:px-6 sm:py-16 md:py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Pronto para dar o primeiro passo em direção ao seu bem-estar?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
          Não passe por isso sozinho. O atendimento online permite que você faça
          suas sessões no conforto da sua casa, com total sigilo.
        </p>

        <div className="mt-8">
          <a
            href="https://wa.me/5500000000000?text=Olá%2C%20gostaria%20de%20iniciar%20meu%20atendimento."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#047857] sm:w-auto sm:px-8 sm:py-4 sm:text-base"
          >
            Iniciar Atendimento via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}