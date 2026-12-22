import { useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { ATELIER_CONFIG, buildWhatsAppUrl } from './config';
import { DRESSES, OCCASIONS, SIZES, photo, type Dress } from './data';
import { toggleFavorite } from './favorites';
import { Reveal } from './Reveal';
import { CARD, Heading, LINE, PILL, WRAP, scrollToId } from './ui';

export interface Request {
  name: string;
  detail: string;
  models: string;
  status: string;
}

const EXAMPLES: Request[] = [
  { name: 'Mariana S. (exemplo)', detail: 'Noiva · sábado, 10h', models: 'Helena, Liz', status: 'Confirmada' },
  { name: 'Juliana R. (exemplo)', detail: 'Madrinha · sábado, 14h', models: 'Olívia', status: 'Aguardando retorno' },
  { name: 'Beatriz L. (exemplo)', detail: 'Debutante · domingo, 11h', models: 'Jasmim, Melina', status: 'Confirmada' },
];

const br = (v: string) => v.split('-').reverse().join('/');
const input = 'mt-1.5 min-h-[48px] w-full min-w-0 rounded-xl border border-line bg-white px-4 text-[14px] normal-case tracking-normal text-ink';

function Field({ title, children }: { title: string; children: ReactNode }) {
  return <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{title}{children}</label>;
}

export function Booking({ chosen, onSend }: { chosen: Dress[]; onSend: (r: Request) => void }) {
  const [form, setForm] = useState({ name: '', occasion: '', size: '', event: '', visit: '', notes: '' });
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm({ ...form, [key]: e.target.value });
    setError(false);
    setCopied(false);
  };
  // Sem escolha no formulário, usa a ocasião do primeiro modelo salvo.
  const occasion = form.occasion || chosen[0]?.occasion || 'Noiva';

  const message = [
    `${ATELIER_CONFIG.whatsappGreetingPrefix} Meu nome é ${form.name.trim() || '...'} e gostaria de agendar uma prova.`,
    `• Ocasião: ${occasion}`,
    form.size !== '' && `• Tamanho: ${form.size}`,
    form.event !== '' && `• Data do evento: ${br(form.event)}`,
    form.visit !== '' && `• Dia preferido para a prova: ${br(form.visit)}`,
    '',
    chosen.length
      ? `Modelos que quero provar:\n${chosen.map((d, i) => `${i + 1}. ${d.name} (${d.occasion}, ${d.color})`).join('\n')}`
      : 'Ainda não escolhi modelos. Podem me ajudar?',
    form.notes.trim() !== '' && `\nObservação: ${form.notes.trim()}`,
  ].filter((line) => line !== false).join('\n');

  return (
    <section id="agendar" className="bg-ink py-24 text-white">
      <div className={WRAP}>
        <Heading dark eyebrow="Agende sua prova" title="Seu pedido chega pronto no WhatsApp" text="Preencha e acompanhe ao lado a mensagem que o ateliê vai receber." />
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Reveal className="space-y-4 rounded-3xl bg-white p-6 text-ink">
            <h3 className="font-serif text-3xl">Pedido de prova</h3>
            <Field title="Seu nome">
              <input id="booking-name" value={form.name} onChange={set('name')} autoComplete="name" placeholder="Ex.: Ana Clara" aria-invalid={error} className={input} />
            </Field>
            {error && <p role="alert" className="text-[13px] text-red-700">Informe seu nome para enviar o pedido.</p>}
            <div className="grid grid-cols-2 gap-3">
              <Field title="Ocasião">
                <select value={occasion} onChange={set('occasion')} className={input}>{OCCASIONS.map((o) => <option key={o.name}>{o.name}</option>)}</select>
              </Field>
              <Field title="Tamanho">
                <select value={form.size} onChange={set('size')} className={input}>
                  <option value="">Prefiro não dizer</option>
                  {SIZES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field title="Data do evento"><input type="date" value={form.event} onChange={set('event')} className={input} /></Field>
              <Field title="Dia da prova"><input type="date" value={form.visit} onChange={set('visit')} className={input} /></Field>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Modelos que quero provar</p>
              <div className="mt-1.5 rounded-xl border border-dashed border-line p-3 text-[13px] text-muted">
                {chosen.length === 0 && <>Nenhum ainda. <button type="button" onClick={() => scrollToId('catalogo')} className="text-gold underline">Ver o catálogo</button> ou envie assim mesmo.</>}
                {chosen.map((d) => (
                  <div key={d.id} className="flex items-center gap-3 py-1">
                    <img src={photo(d.img, 100)} alt="" className="h-12 w-9 rounded object-cover" />
                    <span className="flex-1 text-ink">{d.name} <span className="text-muted">· {d.occasion}</span></span>
                    <button type="button" onClick={() => toggleFavorite(d.id)} aria-label={`Remover ${d.name}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-line"><X className="h-4 w-4" /></button>
                  </div>
                ))}
              </div>
            </div>
            <Field title="Algo mais? (opcional)">
              <textarea rows={3} value={form.notes} onChange={set('notes')} placeholder="Ex.: casamento no campo, prefiro manga longa" className={`${input} py-3`} />
            </Field>
            <a
              href={buildWhatsAppUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (!form.name.trim()) {
                  e.preventDefault();
                  setError(true);
                  document.getElementById('booking-name')?.focus();
                  return;
                }
                onSend({
                  name: form.name.trim(),
                  detail: `${occasion}${form.visit ? ` · prova ${br(form.visit)}` : ''}`,
                  models: chosen.map((d) => d.name).join(', ') || 'a definir',
                  status: 'Novo pedido',
                });
              }}
              className={`${PILL} w-full bg-[#1F9D55] text-white hover:bg-[#188247]`}
            >
              Enviar pedido pelo WhatsApp
            </a>
          </Reveal>

          <Reveal delay={150} className="lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#0F171C] p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-serif text-xl">{ATELIER_CONFIG.atelierName[0]}</span>
                <p className="font-medium">{ATELIER_CONFIG.atelierName}</p>
              </div>
              <p className="ml-auto max-w-sm whitespace-pre-line break-words rounded-xl bg-[#075E4B] p-4 text-[13px] leading-[1.6]">{message}</p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button type="button" className={`${PILL} border border-white/40 hover:bg-white/10`} onClick={() => navigator.clipboard?.writeText(message).then(() => setCopied(true), () => setCopied(false))}>
                {copied ? 'Mensagem copiada' : 'Copiar mensagem'}
              </button>
              <button type="button" className={`${PILL} bg-white text-ink hover:bg-gold-light`} onClick={() => scrollToId('painel')}>Ver o lado da loja</button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const TABS = ['Agendamentos', 'Meu catálogo', 'Favoritos das clientes'];

export function Panel({ requests, hidden, onToggle, favorites }: {
  requests: Request[]; hidden: string[]; onToggle: (id: string) => void; favorites: Dress[];
}) {
  const [tab, setTab] = useState(TABS[0]);
  const all = [...requests, ...EXAMPLES];
  const stats = [
    [all.length, 'Pedidos na lista*'],
    [DRESSES.length - hidden.length, 'Modelos no ar'],
    [favorites.length, 'Favoritos neste aparelho'],
    ['24h', 'Catálogo disponível'],
  ];
  return (
    <section id="painel" className="bg-sand py-24">
      <div className={WRAP}>
        <Heading eyebrow="Visão da loja" title="O painel por trás do site" text="Demonstração do que a dona da loja pode acompanhar: pedidos, catálogo e o que as clientes mais salvam." />
        <Reveal className={`${CARD} overflow-hidden shadow-xl shadow-black/5`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
            <p className="font-medium">Painel da loja <span className="text-[12px] font-normal text-muted">· demonstração</span></p>
            <div className="flex flex-wrap gap-2">
              {TABS.map((t) => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={`min-h-[44px] rounded-full border px-4 text-[13px] ${tab === t ? 'border-ink bg-ink text-white' : 'border-line'}`}>{t}</button>)}
            </div>
          </div>
          <div className="p-5">
            <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {stats.map(([n, text]) => (
                <div key={text} className="rounded-xl bg-sand p-4">
                  <p className="font-serif text-3xl">{n}</p>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-muted">{text}</p>
                </div>
              ))}
            </div>
            <ul className="divide-y divide-line">
              {tab === TABS[0] && all.map((r, i) => (
                <li key={i} className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <div><p className="font-medium">{r.name}</p><p className="text-[13px] text-muted">{r.detail} · quer provar: <strong className="font-medium text-ink">{r.models}</strong></p></div>
                  <span className="rounded-full bg-sand px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-gold">{r.status}</span>
                </li>
              ))}
              {tab === TABS[1] && DRESSES.map((d) => {
                const on = !hidden.includes(d.id);
                return (
                  <li key={d.id} className="flex items-center gap-3 py-3">
                    <img src={photo(d.img, 100)} alt="" loading="lazy" className="h-14 w-11 rounded object-cover" />
                    <div className="flex-1"><p className="font-medium">{d.name}</p><p className="text-[12px] text-muted">{d.occasion} · {d.color}</p></div>
                    <button type="button" role="switch" aria-checked={on} aria-label={`${d.name} no catálogo`} onClick={() => onToggle(d.id)} className={`min-h-[44px] w-24 rounded-full text-[11px] font-medium uppercase ${on ? 'bg-[#1F9D55] text-white' : 'bg-line text-muted'}`}>{on ? 'No ar' : 'Oculto'}</button>
                  </li>
                );
              })}
              {tab === TABS[2] && favorites.length === 0 && <li className="py-6 text-center text-muted">Salve um modelo no catálogo para vê-lo aqui.</li>}
              {tab === TABS[2] && favorites.map((d) => (
                <li key={d.id} className="flex items-center gap-3 py-3">
                  <img src={photo(d.img, 100)} alt="" className="h-14 w-11 rounded object-cover" />
                  <div><p className="font-medium">{d.name}</p><p className="text-[12px] text-muted">{d.occasion} · {d.color}</p></div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] text-muted">* Nomes marcados como exemplo são fictícios. Os dados desta demonstração somem ao recarregar a página.</p>
            <button type="button" onClick={() => scrollToId('catalogo')} className={`${LINE} mt-4`}>Ver o catálogo</button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
