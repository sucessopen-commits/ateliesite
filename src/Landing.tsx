import { Check } from 'lucide-react';
import { ATELIER_CONFIG, buildWhatsAppUrl } from './config';
import { FAQ, OCCASIONS, photo, type Occasion } from './data';
import { Brand, NAV } from './Header';
import { Reveal } from './Reveal';
import { CARD, Heading, LINE, PILL, WRAP, scrollToId } from './ui';

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[88svh] items-center overflow-hidden bg-ink text-white">
      <img src={photo('1791561955072-fedf18cba925', 2000)} alt="Imagem ilustrativa: perfil de uma mulher com brinco" className="hero-photo absolute inset-0 h-full w-full -scale-x-100 object-cover object-[50%_30%]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
      <div className={`${WRAP} relative py-20`}>
        <p className="hero-in text-[12px] font-medium uppercase tracking-[0.3em] text-gold-light">Noivas · Festa · Trajes sociais</p>
        <h1 className="hero-in [animation-delay:150ms] mt-6 max-w-xl font-serif text-[clamp(3rem,8vw,5.5rem)] font-medium leading-[1.02]">
          A roupa do seu grande momento, <em className="font-normal text-gold-light">com hora marcada</em>
        </h1>
        <p className="hero-in [animation-delay:350ms] mt-6 max-w-md text-[16px] leading-[1.7] text-white/80">
          Veja o catálogo, salve os modelos que combinam com você e peça sua prova. Você chega ao ateliê sabendo o que quer vestir.
        </p>
        <div className="hero-in [animation-delay:550ms] mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={() => scrollToId('agendar')} className={`${PILL} bg-white text-ink hover:bg-gold-light`}>Agendar minha prova</button>
          <button type="button" onClick={() => scrollToId('catalogo')} className={`${PILL} border border-white/60 text-white hover:bg-white/10`}>Ver o catálogo</button>
        </div>
        <div className="hero-in [animation-delay:750ms] mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/25 pt-6">
          {[['Hora marcada', 'Atendimento só seu'], ['Aluguel e venda', 'Para cada ocasião'], ['Ajuste incluso', 'Na sua medida']].map(([title, note]) => (
            <div key={title}>
              <p className="font-serif text-xl leading-tight">{title}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-white/60">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Occasions({ onPick }: { onPick: (o: Occasion) => void }) {
  return (
    <section id="ocasioes" className="py-24">
      <div className={WRAP}>
        <Heading eyebrow="Para cada momento" title="Qual é a sua ocasião?" text="Toque em uma opção e o catálogo já abre filtrado para você." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {OCCASIONS.map((item, i) => (
            <Reveal key={item.name} delay={i * 90}>
              <button type="button" onClick={() => onPick(item.name)} className="group relative block aspect-[2/3] w-full overflow-hidden rounded-xl bg-sand text-left text-white">
                <img src={photo(item.img, 500)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 pt-12">
                  <span className="block font-serif text-xl">{item.name}</span>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-gold-light">{item.note}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const COLLECTIONS: { tag: string; title: string; text: string; img: string; occasion: Occasion }[] = [
  { tag: 'Coleção Clássica', title: 'Para o “sim”', text: 'Renda, cetim e linhas que não saem de moda.', img: '1550005809-91ad75fb315f', occasion: 'Noiva' },
  { tag: 'Coleção Campo', title: 'Madrinhas em sintonia', text: 'Tons suaves para o cortejo todo combinar.', img: '1772133924806-d4d7a4c20b41', occasion: 'Madrinha' },
  { tag: 'Coleção Noite', title: 'Feita para brilhar', text: 'Festa, formatura e 15 anos com personalidade.', img: '1562349502-153e491776bc', occasion: 'Festa' },
];

export function Collections({ onPick }: { onPick: (o: Occasion) => void }) {
  return (
    <section className="bg-sand py-24">
      <div className={WRAP}>
        <Heading eyebrow="Coleções" title="Três estilos, um só ateliê" text="Um acervo organizado por clima e ocasião, para escolher com facilidade." />
        <div className="grid gap-4 md:grid-cols-3">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.tag} delay={i * 140}>
              <button type="button" onClick={() => onPick(c.occasion)} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl text-left text-white">
                <img src={photo(c.img, 800)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-6 pt-24">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.24em] text-gold-light">{c.tag}</span>
                  <span className="mt-1 block font-serif text-3xl leading-tight">{c.title}</span>
                  <span className="mt-2 block text-[13px] text-white/80">{c.text}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  const steps = [
    ['Salve e agende', 'Escolha os modelos no catálogo e envie o pedido de prova. Seu nome, a data e os modelos chegam organizados no WhatsApp.'],
    ['Consultoria e prova', 'No dia marcado, os modelos já estão separados. Ajudamos a comparar caimento, cor e tecido, sem pressa.'],
    ['Ajuste e entrega', 'Depois da escolha, ajustamos na sua medida e deixamos tudo pronto perto da data do evento.'],
  ];
  return (
    <section id="como-funciona" className="py-24">
      <div className={WRAP}>
        <Heading center eyebrow="Como funciona a visita" title="Do site ao provador em 3 passos" />
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={i * 140} className={`${CARD} p-7`}>
              <span className="font-serif text-4xl text-gold">0{i + 1}</span>
              <h3 className="mt-3 font-serif text-2xl">{title}</h3>
              <p className="mt-2 text-[14px] leading-[1.7] text-muted">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Atelier() {
  return (
    <section id="atelie" className="py-24">
      <div className={`${WRAP} grid items-center gap-16 lg:grid-cols-2`}>
        <Reveal className="relative pb-10 pr-10">
          <img src={photo('1781269119690-8fa19aafe13d')} alt="Imagem ilustrativa: vestidos expostos em um ateliê" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
          <img src={photo('1774660810310-5023390fe028', 500)} alt="Imagem ilustrativa: vestido no cabide" loading="lazy" className="absolute bottom-0 right-0 aspect-[4/3] w-1/2 rounded-xl border-4 border-cream object-cover" />
        </Reveal>
        <div>
          <Heading eyebrow="O ateliê" title="Cuidado de quem entende de vestir" text={`No ${ATELIER_CONFIG.atelierName}, ${ATELIER_CONFIG.stylistName} acompanha cada cliente, da escolha do modelo ao último ajuste.`} />
          <ul className="mb-8 space-y-3 text-[14px]">
            {['Hora marcada, uma cliente por vez', 'Aluguel e venda com ajuste incluso', 'Modelos separados antes da sua chegada', 'Condições claras, sem surpresa'].map((item, i) => (
              <Reveal as="li" key={item} delay={i * 90} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sand text-gold"><Check className="h-4 w-4" /></span>
                {item}
              </Reveal>
            ))}
          </ul>
          <a href={buildWhatsAppUrl(`${ATELIER_CONFIG.whatsappGreetingPrefix} Quero conhecer o ateliê.`)} target="_blank" rel="noopener noreferrer" className={LINE}>Conhecer o ateliê</a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="duvidas" className="py-24">
      <div className="mx-auto max-w-2xl px-5">
        <Heading center eyebrow="Dúvidas frequentes" title="Antes da sua prova" text="O que toda cliente pergunta, respondido aqui." />
        <Reveal className="divide-y divide-line border-b border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-serif text-xl">
                {q}<span aria-hidden="true" className="text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 text-[14px] leading-[1.7] text-muted">{a}<span className="mt-1 block text-[11px] text-gold">Exemplo de resposta</span></p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="pb-24">
      <Reveal className={WRAP}>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-24 text-center text-white">
          <img src={photo('1790716624309-48897163ac3d', 1600)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
          <div className="relative">
            <h2 className="font-serif text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-[1.1]">Pronta para se ver no espelho?</h2>
            <p className="mx-auto mt-4 mb-8 max-w-md text-white/80">Salve seus modelos e peça a prova. O resto é com a gente.</p>
            <button type="button" onClick={() => scrollToId('agendar')} className={`${PILL} bg-white text-ink hover:bg-gold-light`}>Agendar minha prova</button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer({ onPick }: { onPick: (o: Occasion) => void }) {
  const title = 'mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light';
  return (
    <footer className="bg-ink py-16 text-[14px] text-white/70">
      <div className={`${WRAP} grid gap-10 sm:grid-cols-2 lg:grid-cols-4`}>
        <div>
          <p className="text-white"><Brand /></p>
          <p className="mt-4 leading-[1.7]">Noivas, festa e trajes sociais com atendimento de hora marcada.</p>
        </div>
        <div>
          <p className={title}>Ocasiões</p>
          {OCCASIONS.map((o) => <button key={o.name} type="button" onClick={() => onPick(o.name)} className="block py-1.5 hover:text-white">{o.name}</button>)}
        </div>
        <div>
          <p className={title}>A loja</p>
          {[...NAV.slice(2), ['painel', 'Visão da loja']].map(([id, label]) => <a key={id} href={`#${id}`} className="block py-1.5 hover:text-white">{label}</a>)}
        </div>
        <div>
          <p className={title}>Contato</p>
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="block py-1.5 hover:text-white">WhatsApp {ATELIER_CONFIG.whatsappDisplay}</a>
          <a href={ATELIER_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="block py-1.5 hover:text-white">{ATELIER_CONFIG.instagramHandle}</a>
        </div>
      </div>
      <p className={`${WRAP} mt-12 text-[12px] text-white/45`}>© {new Date().getFullYear()} {ATELIER_CONFIG.atelierName} — site modelo demonstrativo. Imagens ilustrativas.</p>
    </footer>
  );
}
