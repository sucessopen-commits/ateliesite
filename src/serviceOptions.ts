/**
 * Opções e mensagens prontas dos painéis de serviços — Modelo de site para ateliê
 *
 * Para alterar perguntas, opções ou textos do WhatsApp, basta editar este arquivo.
 * Se a cliente informar a data do evento, será acrescentada automaticamente ao final:
 * " A data é dd/mm/aaaa."
 */

import { ATELIER_CONFIG, buildWhatsAppUrl } from './config';
import { SECTION_PHOTOS, type PhotoSlot } from './photos';

export interface ServiceOption {
  id: string;
  label: string;
  message: string;
}

export interface ServiceConfig {
  id: 'casamentos' | 'festa' | 'alteracoes';
  index: string;
  title: string;
  description: string;
  ctaLabel: string;
  question: string;
  photo: PhotoSlot;
  options: ServiceOption[];
}

export const SERVICES_DATA: ServiceConfig[] = [
  {
    id: 'casamentos',
    index: '01',
    title: 'Casamentos',
    description:
      'Vestidos sob medida e exclusivos para noivas, madrinhas, mães e convidadas, criados em sintonia com o estilo da celebração e o conforto que o dia pede.',
    ctaLabel: 'Conversar sobre casamentos',
    question: 'Qual é o seu papel no casamento?',
    photo: SECTION_PHOTOS.serviceBridal,
    options: [
      {
        id: 'noiva',
        label: 'Sou a noiva',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Sou a noiva e gostaria de conversar sobre um vestido de noiva sob medida.`,
      },
      {
        id: 'madrinha',
        label: 'Sou madrinha',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Sou madrinha em um casamento e quero um vestido sob medida.`,
      },
      {
        id: 'mae',
        label: 'Sou mãe da noiva ou do noivo',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Sou mãe da noiva ou do noivo e quero um vestido sob medida.`,
      },
      {
        id: 'convidada-casamento',
        label: 'Sou convidada',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Sou convidada em um casamento e quero um vestido sob medida.`,
      },
      {
        id: 'renovacao-votos',
        label: 'Já sou esposa (renovação de votos)',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Já sou esposa e gostaria de um vestido sob medida para a minha renovação de votos.`,
      },
    ],
  },
  {
    id: 'festa',
    index: '02',
    title: 'Festa e Formatura',
    description:
      'Criações autorais para formandas, debutantes e convidadas, unindo proporção equilibrada, tecidos nobres e acabamento refinado.',
    ctaLabel: 'Conversar sobre festa e formatura',
    question: 'Qual é a ocasião?',
    photo: SECTION_PHOTOS.serviceParty,
    options: [
      {
        id: 'formanda',
        label: 'Sou formanda',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Sou formanda e quero um vestido sob medida para a minha formatura.`,
      },
      {
        id: 'convidada-formatura',
        label: 'Vou a uma formatura como convidada',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Vou a uma formatura como convidada e quero um vestido sob medida.`,
      },
      {
        id: 'quinze-anos',
        label: 'Festa de 15 anos',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Quero um vestido sob medida para uma festa de 15 anos.`,
      },
      {
        id: 'outra-festa',
        label: 'Outra festa',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Tenho uma festa e quero conversar sobre um vestido sob medida.`,
      },
    ],
  },
  {
    id: 'alteracoes',
    index: '03',
    title: 'Alterações',
    description:
      'Serviço especializado de costura, ajustes e pequenas transformações para que o seu vestido vista com precisão e segurança.',
    ctaLabel: 'Conversar sobre alterações',
    question: 'O que você precisa ajustar?',
    photo: SECTION_PHOTOS.serviceAlterations,
    options: [
      {
        id: 'ajuste-noiva',
        label: 'Vestido de noiva',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Preciso ajustar um vestido de noiva.`,
      },
      {
        id: 'ajuste-festa',
        label: 'Vestido de festa',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Preciso ajustar um vestido de festa.`,
      },
      {
        id: 'ajuste-medida-barra',
        label: 'Ajuste de medida ou barra',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Preciso fazer um ajuste de medida ou barra.`,
      },
      {
        id: 'outra-alteracao',
        label: 'Outra alteração',
        message:
          `${ATELIER_CONFIG.whatsappGreetingPrefix} Preciso de um serviço de costura e alterações.`,
      },
    ],
  },
];

export function formatEventDate(dateValue: string): string {
  if (!dateValue) return '';
  const parts = dateValue.split('-');
  if (parts.length !== 3) return dateValue;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function buildServiceWhatsAppUrl(
  baseMessage: string,
  eventDate: string
): string {
  const formattedDate = formatEventDate(eventDate);
  const fullMessage = formattedDate
    ? `${baseMessage} A data é ${formattedDate}.`
    : baseMessage;
  return buildWhatsAppUrl(fullMessage);
}
