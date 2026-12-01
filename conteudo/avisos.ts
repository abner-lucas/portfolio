import type { Aviso } from '@/lib/tipos';

/**
 * Mural de avisos: a atividade ou o subprojeto mais recente de cada
 * disciplina (quando houver), conforme publicado no portal dela.
 *
 * - `disciplina`: `id` de uma disciplina (veja `disciplinas.ts`) ou `'geral'`.
 * - `fixado: true` mantém o aviso no topo e o leva para "Em destaque".
 * - Estudantes que acompanham a disciplina veem um selo de "novo" até lerem.
 * - Ao publicar uma atividade nova no portal, troque o aviso da disciplina aqui
 *   (mudando também o `id`, para o selo de "novo" voltar a aparecer).
 */
const CG = 'https://abner-lucas.github.io/computacao-grafica';
const WEB = 'https://abner-lucas.github.io/programacao-web';
const ED = 'https://abner-lucas.github.io/estrutura-de-dados';
const RC = 'https://abner-lucas.github.io/redes-computadores';
const EB = 'https://abner-lucas.github.io/eletronica-basica';
const MSC = 'https://abner-lucas.github.io/manutencao-suporte-pc';

export const avisos: Aviso[] = [
  {
    id: '2026-10-boas-vindas',
    titulo: 'Acompanhe suas turmas por aqui',
    texto:
      'Marque as disciplinas que você cursa em "Acompanhar turmas". Os avisos novos delas aparecem no sino do topo da página, sem precisar de login.',
    disciplina: 'geral',
    data: '2026-10-20',
    fixado: true,
  },
  {
    id: '2026-12-eb-lb04-seletor-leds',
    titulo: 'LB-04 · Laboratório avaliativo: seletor de LEDs com diodo e chave',
    texto:
      'Esquema, placa, trilhas, DRC e vista 3D no EasyEDA Std, só com peças de furo. Cada aluno recebe uma ficha com o texto, o tamanho e a cor da própria placa.',
    disciplina: 'eletronica-basica',
    data: '2026-12-01',
    link: { rotulo: 'Abrir laboratório', url: `${EB}/projetos/03-lab-avaliativo-easyeda/index.html` },
  },
  {
    id: '2026-11-rc-lab05-dhcp',
    titulo: 'Lab 05 · Configurar DHCP no roteador sem fio',
    texto:
      'Último laboratório da série no Packet Tracer: baixe o arquivo .pka e siga o passo a passo para o roteador distribuir endereços aos clientes.',
    disciplina: 'redes-de-computadores',
    data: '2026-11-30',
    link: { rotulo: 'Abrir o passo a passo', url: `${RC}/labs/configurar-dhcp-wireless.html` },
  },
  {
    id: '2026-11-cg-mundo-3d',
    titulo: 'Atividade avaliativa · Mundo 3D (em duplas)',
    texto:
      'A central da atividade reúne o roteiro com as etapas, o projeto base e os critérios de avaliação. Para modelar, use o tutorial completo de Blender do portal.',
    disciplina: 'computacao-grafica',
    data: '2026-11-27',
    link: { rotulo: 'Abrir a atividade', url: `${CG}/02-atividade-site-com-modelos-3d/` },
  },
  {
    id: '2026-11-ed-laboratorio-abb',
    titulo: 'Laboratório · Árvore binária de busca',
    texto:
      'Orientações e ficha passo a passo no Simulador Estoque ABB. Baixe a ficha do aluno (.docx) e faça os exercícios no Colab.',
    disciplina: 'estrutura-de-dados',
    data: '2026-11-26',
    link: { rotulo: 'Abrir o laboratório', url: `${ED}/aulas/01-arvores-binarias/laboratorio/` },
  },
  {
    id: '2026-11-msc-benchmark',
    titulo: 'Laboratório de benchmark',
    texto: 'Testes de estresse, registro das medições e laudo técnico. O roteiro e a apresentação da aula estão no portal.',
    disciplina: 'manutencao-e-suporte',
    data: '2026-11-25',
    link: { rotulo: 'Abrir o roteiro', url: `${MSC}/laboratorio-benchmark/` },
  },
  {
    id: '2026-10-web-responsivo',
    titulo: '3ª avaliação: personalização de site responsivo',
    texto:
      'Baixem o pacote do projeto-base, sigam o checklist de testes e publiquem a versão final. As orientações completas estão no portal da disciplina.',
    disciplina: 'programacao-web',
    data: '2026-10-15',
    link: { rotulo: 'Ver orientações', url: `${WEB}/projetos/03-atividade-3-avaliacao/index.html` },
  },
];
