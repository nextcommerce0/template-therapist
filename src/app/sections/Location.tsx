export default function Location() {
  return (
    <section
      id="localizacao"
      className="bg-[#FFFFFF] py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 md:gap-12 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Conteúdo */}
        <div>
          <div className="max-w-2xl text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-[#1F2937] sm:text-4xl">
              Onde nos encontrar
            </h2>

            <p className="mt-5 text-base leading-7 text-[#1F2937]/80 sm:text-lg sm:leading-8">
              Ofereço estrutura completa para atendimentos presenciais em uma
              localização discreta, acessível e confortável.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-[#7C3AED]/10 bg-[#F4F4F5] p-5 sm:p-6">
              <p className="text-sm font-semibold text-[#1F2937] sm:text-base">
                📍 Endereço
              </p>
              <p className="mt-2 text-sm leading-6 text-[#1F2937]/70 sm:text-[15px]">
                Av. Paulista, 1000 - Conjunto 42 - Bela Vista, São Paulo - SP
              </p>
            </div>

            <div className="rounded-2xl border border-[#7C3AED]/10 bg-[#F4F4F5] p-5 sm:p-6">
              <p className="text-sm font-semibold text-[#1F2937] sm:text-base">
                🕒 Horários
              </p>
              <p className="mt-2 text-sm leading-6 text-[#1F2937]/70 sm:text-[15px]">
                Seg a Sex, das 08h às 21h
              </p>
            </div>

            <div className="rounded-2xl border border-[#7C3AED]/10 bg-[#F4F4F5] p-5 sm:p-6">
              <p className="text-sm font-semibold text-[#1F2937] sm:text-base">
                📞 Telefone
              </p>
              <p className="mt-2 text-sm leading-6 text-[#1F2937]/70 sm:text-[15px]">
                (11) 99999-9999
              </p>
            </div>
          </div>
        </div>

        {/* Mapa */}
        <div className="overflow-hidden rounded-2xl border border-[#7C3AED]/10 bg-[#F4F4F5] shadow-md">
          <div className="h-80 w-full sm:h-95 lg:h-115">
            {/* Troque o src abaixo pelo link EMBED real do Google Maps */}
            <iframe
              src="https://www.google.com/maps/embed?pb=SEU_LINK_AQUI"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa com localização do consultório"
            />
          </div>
        </div>
      </div>
    </section>
  );
}