import { Reveal } from './Reveal';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Conversa inicial',
    description:
      'Entendemos o tipo de celebração, o horário, o clima desejado e as referências que refletem a sua personalidade.',
  },
  {
    number: '02',
    title: 'Desenho e escolha de tecidos',
    description:
      'Definimos a proposta de modelagem, o croqui exclusivo e selecionamos tecidos, texturas e acabamentos em conjunto.',
  },
  {
    number: '03',
    title: 'Medidas',
    description:
      'Tiramos todas as medidas com precisão no ateliê para construir a base moldada exclusivamente para o seu corpo.',
  },
  {
    number: '04',
    title: 'Provas e ajustes',
    description:
      'Acompanhamos a evolução da peça em provas cuidadosas, refinando proporções, conforto, caimento e cada detalhe manual.',
  },
  {
    number: '05',
    title: 'Entrega',
    description:
      'O vestido é finalizado, revisado ponto a ponto e entregue pronto para acompanhar o seu momento com tranquilidade.',
  },
];

export function ProcessSection() {
  return (
    <section
      id="processo"
      className="border-t border-[#E4DDD1] bg-[#F5F1EA]/65 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Cabeçalho fixo em desktop */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="text-[12px] font-normal tracking-[0.08em] text-[#8F734D]">
                Passo a passo da criação
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="mt-4 font-serif text-[clamp(2rem,4.5vw,3.1rem)] font-light leading-[1.12] text-[#1C1A18]">
                Do primeiro encontro ao último ajuste
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 max-w-sm text-[14px] leading-[1.8] font-light text-[#5A534B]">
                Um processo tranquilo e transparente, pensado para que você se sinta acolhida em cada etapa da construção do seu vestido.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Lista editorial dos 5 passos */}
        <div className="lg:col-span-8">
          <ol className="divide-y divide-[#DFD6C7] border-t border-b border-[#DFD6C7]">
            {PROCESS_STEPS.map((step) => (
              <Reveal
                as="li"
                key={step.number}
                className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-10"
              >
                <span className="font-serif text-lg font-light tracking-[0.08em] text-[#8F734D] tabular-nums sm:col-span-2">
                  {step.number}
                </span>

                <h3 className="font-serif text-[1.6rem] font-light leading-snug text-[#1C1A18] sm:col-span-4 sm:text-[1.75rem]">
                  {step.title}
                </h3>

                <p className="text-[14px] leading-[1.75] font-light text-[#5A534B] sm:col-span-6">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
