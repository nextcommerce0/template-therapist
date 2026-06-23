import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="overflow-hidden bg-[#F4F4F5] py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:gap-12 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Conteúdo */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
          <span className="inline-flex max-w-full items-center rounded-full bg-[#7C3AED]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7C3AED] sm:px-4 sm:text-xs">
            Psicoterapia Online & Presencial
          </span>

          <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight text-[#1F2937] sm:text-5xl lg:text-6xl">
            Um espaço seguro para o seu{' '}
            <span className="text-[#7C3AED]">autoconhecimento</span> e evolução.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#1F2937]/70 sm:text-lg sm:leading-8">
            Atendimento especializado para jovens e adultos. Recupere o equilíbrio
            emocional, supere a ansiedade e construa uma mente mais resiliente.
          </p>

          <div className="mt-8 w-full sm:w-auto">
            <a
              href="https://wa.me/5500000000000?text=Olá%2C%20gostaria%20de%20agendar%20minha%20primeira%20sessão."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#047857] hover:shadow-xl sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            >
              <span>Agendar Minha Primeira Sessão</span>
              <svg
                className="h-5 w-5 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.6.95 3.488 1.451 5.414 1.452 5.541 0 10.051-4.512 10.054-10.058.002-2.687-1.043-5.213-2.94-7.114C17.22 1.533 14.7.487 12.012.487 6.468.487 1.958 4.999 1.956 10.545c-.001 1.93.501 3.81 1.456 5.416l-.955 3.486 3.579-.938zm12.107-5.467c-.312-.156-1.85-.912-2.134-1.016-.283-.104-.49-.156-.696.156-.206.312-.798 1.016-.979 1.223-.18.207-.361.233-.674.077-.312-.156-1.316-.485-2.507-1.548-.927-.827-1.553-1.849-1.734-2.16-.18-.312-.019-.481.137-.636.141-.139.312-.363.468-.544.156-.181.208-.311.312-.518.104-.207.052-.389-.026-.544-.078-.156-.696-1.678-.954-2.299-.25-.601-.505-.519-.695-.529-.18-.009-.387-.01-.594-.01-.207 0-.542.078-.826.389-.283.311-1.082 1.058-1.082 2.581s1.113 2.999 1.269 3.206c.156.207 2.192 3.347 5.308 4.692.741.32 1.32.512 1.771.655.745.237 1.423.203 1.958.123.596-.089 1.85-.756 2.109-1.449.259-.693.259-1.295.182-1.419-.078-.124-.283-.197-.595-.353z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Imagem */}
        <div className="order-1 mx-auto w-full max-w-[320px] sm:max-w-95 md:max-w-115 lg:order-2 lg:max-w-none">
          <div className="relative aspect-[4/4.6] w-full sm:aspect-[4/4.8] lg:aspect-[4/4.7]">
            <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-4xl bg-[#7C3AED]/10 sm:translate-x-3 sm:translate-y-3" />
            <div className="relative h-full w-full overflow-hidden rounded-4xl shadow-xl">
              <Image
                src="/hero.jpg"
                alt="Foto profissional do psicólogo"
                fill
                priority
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 460px, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}