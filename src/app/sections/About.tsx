import Image from "next/image";

export default function About() {
  return (
    <section
      id="sobre"
      className="bg-[#FFFFFF] py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:gap-12 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Imagem */}
        <div className="mx-auto w-full max-w-[320px] sm:max-w-95 md:max-w-105 lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-3/4 w-full overflow-hidden rounded-2xl shadow-lg sm:rounded-[1.75rem]">
            <Image
              src="/about.jpg"
              alt="Psicólogo no consultório"
              fill
              sizes="(max-width: 640px) 320px, (max-width: 1024px) 420px, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="lg:col-span-7">
          <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-[#1F2937] sm:text-4xl">
              Sobre o Profissional
            </h2>

            <p className="mt-5 text-base leading-7 text-[#1F2937]/80 sm:text-lg sm:leading-8">
              Olá, sou o <strong>Dr. Alex Silva (CRP 00/00000)</strong>.
              Acredito que a terapia é um caminho de transformação e liberdade
              individual. Utilizo a abordagem psicanalítica contemporânea
              combinada com técnicas modernas para ajudar meus pacientes a
              compreenderem seus padrões de comportamento e superarem travas
              emocionais.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="rounded-2xl border border-[#7C3AED]/10 bg-[#F4F4F5] p-5 sm:p-6">
              <div className="mb-3 h-10 w-1 rounded-full bg-[#7C3AED]" />
              <h3 className="text-base font-bold text-[#1F2937] sm:text-lg">
                Formação Sólida
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#1F2937]/70 sm:text-[15px]">
                Graduado e Especialista em Saúde Mental pela USP.
              </p>
            </div>

            <div className="rounded-2xl border border-[#7C3AED]/10 bg-[#F4F4F5] p-5 sm:p-6">
              <div className="mb-3 h-10 w-1 rounded-full bg-[#7C3AED]" />
              <h3 className="text-base font-bold text-[#1F2937] sm:text-lg">
                Experiência Clínica
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#1F2937]/70 sm:text-[15px]">
                +8 anos de prática clínica e centenas de vidas transformadas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
