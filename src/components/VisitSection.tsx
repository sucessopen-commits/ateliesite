import { FAQ, VISIT_STEPS } from '../faq';
import { Reveal } from './Reveal';

export function VisitSection() {
  return (
    <section id="duvidas" className="scroll-mt-16 border-t border-[#E4DDD1] px-5 py-24 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <h2 className="mb-8 font-serif text-[clamp(2rem,4.5vw,3rem)] font-light leading-[1.12]">Como funciona a visita</h2>
          </Reveal>
          <ol className="divide-y divide-[#E4DDD1] border-y border-[#E4DDD1]">
            {VISIT_STEPS.map((step, index) => (
              <Reveal as="li" key={step.title} className="flex gap-5 py-5" delay={index * 120}>
                <span className="font-serif text-xl text-[#8F734D]">{index + 1}</span>
                <div>
                  <h3 className="font-serif text-xl">{step.title}</h3>
                  <p className="mt-1 text-[14px] text-[#5A534B]">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <div>
          <Reveal>
            <h2 className="mb-8 font-serif text-[clamp(2rem,4.5vw,3rem)] font-light leading-[1.12]">Dúvidas frequentes</h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="divide-y divide-[#E4DDD1] border-y border-[#E4DDD1]">
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary className="flex min-h-[60px] cursor-pointer items-center py-3 font-serif text-xl">{item.q}</summary>
                  <p className="pb-5 text-[14px] leading-[1.7] text-[#5A534B]">
                    {item.a}
                    <span className="mt-1 block text-[11px] text-[#8F734D]">Exemplo de resposta</span>
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
