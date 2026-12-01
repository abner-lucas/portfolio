import type { Subapp } from '@/lib/tipos';

/**
 * Subapps (projetos abertos no GitHub) integrados ao portfólio.
 *
 * - `capa`: nome-base do arquivo em `public/midia/projetos/`. Para trocar a
 *   imagem, sobrescreva o arquivo — pode ser .svg, .png, .jpg, .webp ou .avif.
 * - `incorporavel`: abre o subapp dentro do site, em um quadro.
 * - Estrelas e data de atualização vêm da API do GitHub automaticamente.
 */
export const subapps: Subapp[] = [
  {
    id: 'geo3d',
    nome: 'Geo3D · Laboratório Interativo',
    categoria: 'Computação Gráfica',
    descricao:
      'Cinco sólidos com animações de planificação, projeções ortogonais e dez desafios. Acessível (WCAG 2.2 AA) e com Libras.',
    tecnologias: ['Three.js', 'Next.js', 'Acessibilidade'],
    repositorio: 'geo3d-lab-interativo-cg',
    capa: 'geo3d',
    tom: 'lima',
    incorporavel: false,
  },
  {
    id: 'letramento-ia',
    nome: 'Letramento Digital em IA',
    categoria: 'Extensão',
    descricao:
      'Plataforma do curso de Letramento Digital em IA para estudantes e comunidades de Belém, em parceria PRODEPA, iSACI, IFPA e UFPA.',
    tecnologias: ['Next.js', 'Engenharia de prompts', 'IA'],
    repositorio: 'letramento-digital-em-ia',
    demo: 'https://abner-lucas.github.io/letramento-digital-em-ia/',
    capa: 'letramento-ia',
    tom: 'violeta',
    incorporavel: true,
    links: [
      { rotulo: 'Plano de aula · Módulo 1', url: 'https://abner-lucas.github.io/letramento-digital-em-ia/plano/modulo-1/turma/' },
    ],
  },
  {
    id: 'monitor-acai',
    nome: 'MonitorAçaí',
    categoria: 'Pesquisa · IoT',
    descricao:
      'Rodízio aleatório de sensores de umidade do solo (FDR) no sistema agroflorestal irrigado de açaí do Campus Breves, com exportação para planilhas.',
    tecnologias: ['Next.js', 'IoT', 'SheetJS'],
    repositorio: 'monitor-acai',
    demo: 'https://monitoracai.profabnerlucas.com',
    capa: 'monitor-acai',
    tom: 'coral',
    incorporavel: true,
  },
  {
    id: 'computacao-grafica',
    nome: 'Portal de Computação Gráfica',
    categoria: 'Disciplina',
    descricao:
      'Trilha de aprendizado, modelos 3D interativos com Three.js e roteiros das avaliações práticas da disciplina.',
    tecnologias: ['Three.js', 'WebGL', 'GLTF'],
    repositorio: 'computacao-grafica',
    demo: 'https://abner-lucas.github.io/computacao-grafica/',
    capa: 'computacao-grafica',
    tom: 'azul',
    incorporavel: true,
  },
  {
    id: 'programacao-web',
    nome: 'Portal de Programação Web',
    categoria: 'Disciplina',
    descricao:
      'Projetos práticos comentados, roteiros em PDF e pacotes de atividades de HTML5, CSS3 e JavaScript.',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
    repositorio: 'programacao-web',
    demo: 'https://abner-lucas.github.io/programacao-web/',
    capa: 'programacao-web',
    tom: 'ambar',
    incorporavel: true,
  },
  {
    id: 'missao-osi',
    nome: 'Missão OSI · Investigadores da Rede',
    categoria: 'Redes de Computadores',
    descricao:
      'A rede do laboratório caiu! Estudantes do 1º ano investigam as sete camadas com testes simulados (tensão, ARP, ping, TCP, HTTP), Atlas OSI e caderno de evidências.',
    tecnologias: ['Next.js', 'Simulação', 'Gamificação'],
    repositorio: 'missao-osi',
    demo: 'https://osi.profabnerlucas.com/',
    capa: 'missao-osi',
    tom: 'verde',
    incorporavel: true,
  },
  {
    id: 'estrutura-de-dados',
    nome: 'Portal de Estrutura de Dados',
    categoria: 'Disciplina',
    descricao:
      'Aulas com slides animados, Simulador Estoque ABB, bancadas de pilha, fila, lista ligada e ordenação, e 15 práticas no Colab.',
    tecnologias: ['Python', 'Colab', 'Simuladores'],
    repositorio: 'estrutura-de-dados',
    demo: 'https://abner-lucas.github.io/estrutura-de-dados/',
    capa: 'estrutura-de-dados',
    tom: 'verde',
    incorporavel: true,
  },
  {
    id: 'redes-computadores',
    nome: 'Portal de Redes de Computadores',
    categoria: 'Disciplina',
    descricao:
      'Cinco laboratórios no Packet Tracer com passo a passo, montagem de cabo UTP, quiz das camadas OSI e medidor de ping.',
    tecnologias: ['Packet Tracer', 'Modelo OSI', 'TCP/IP'],
    repositorio: 'redes-computadores',
    demo: 'https://abner-lucas.github.io/redes-computadores/',
    capa: 'redes-computadores',
    tom: 'coral',
    incorporavel: true,
  },
  {
    id: 'eletronica-basica',
    nome: 'Portal de Eletrônica Básica',
    categoria: 'Disciplina',
    descricao:
      'Do elétron ao circuito: laboratório virtual e projetos de placa no EasyEDA, do pisca-LED com NE555 ao seletor de LEDs.',
    tecnologias: ['EasyEDA', 'NE555', 'PCB'],
    repositorio: 'eletronica-basica',
    demo: 'https://abner-lucas.github.io/eletronica-basica/',
    capa: 'eletronica-basica',
    tom: 'ambar',
    incorporavel: true,
  },
  {
    id: 'manutencao-suporte-pc',
    nome: 'Portal de Manutenção e Suporte',
    categoria: 'Disciplina',
    descricao:
      'Bancada de montagem e POST, diagnóstico de defeitos, particionador MBR × GPT e laboratório de benchmark.',
    tecnologias: ['Hardware', 'BIOS/UEFI', 'Benchmark'],
    repositorio: 'manutencao-suporte-pc',
    demo: 'https://abner-lucas.github.io/manutencao-suporte-pc/',
    capa: 'manutencao-suporte-pc',
    tom: 'lima',
    incorporavel: true,
  },
  {
    id: 'oficinas',
    nome: 'Oficinas · Impressão 3D',
    categoria: 'Extensão',
    descricao:
      'Oficina aberta à comunidade: do modelo pronto à peça impressa, com simulador de fatiador, guias e material de apoio.',
    tecnologias: ['Impressão 3D', 'Fatiador', 'PLA'],
    repositorio: 'oficinas',
    demo: 'https://abner-lucas.github.io/oficinas/impressao-3d',
    capa: 'oficinas',
    tom: 'violeta',
    incorporavel: true,
  },
  {
    id: 'maker-marajo',
    nome: 'IFPA MAKER Marajó',
    categoria: 'Laboratório maker',
    descricao:
      'Portal interativo 3D do laboratório de prototipagem do Campus Breves: equipamentos, projetos, serviços e agendamento.',
    tecnologias: ['React', 'Three.js', 'Scrollytelling'],
    repositorio: 'maker-marajo',
    demo: 'https://makermarajo.com/',
    capa: 'maker-marajo',
    tom: 'azul',
    incorporavel: false,
  },
];
