import type { Metadata } from 'next';
import { perfil } from '@/conteudo/perfil';
import { trabalhos, CATEGORIAS_PESQUISA } from '@/conteudo/pesquisa';
import { numeroDe } from '@/lib/paginas';
import { CabecalhoPagina } from '@/componentes/layout/CabecalhoPagina';
import { ProximaPagina } from '@/componentes/layout/ProximaPagina';
import { Pesquisa } from '@/componentes/secoes/Pesquisa';
import { TituloSecao } from '@/componentes/ui/TituloSecao';
import { BotaoLink } from '@/componentes/ui/Botao';

export const metadata: Metadata = {
  title: 'Pesquisa & Extensão',
  description: 'Projetos de pesquisa, publicações, pesquisas abertas, orientações de TCC e extensão do Prof. Ábner Lucas.',
};

export default function PaginaPesquisa() {
  const extensao = trabalhos.filter((t) => t.categoria === 'Extensão');
  const pesquisas = trabalhos.filter((t) => CATEGORIAS_PESQUISA.includes(t.categoria));
  return (
    <>
      <CabecalhoPagina
        rotulo="Pesquisa & extensão"
        numero={numeroDe('/pesquisa')}
        titulo="Ciência feita"
        destaque="no Marajó."
        descricao="Na pesquisa, inteligência computacional aplicada a problemas reais: robôs, sinais cerebrais, visão computacional na cadeia do açaí e sensores no campo. Na extensão, cursos e oficinas que levam essa tecnologia para a comunidade."
        trilha={[{ rotulo: 'Pesquisa & extensão' }]}
        numeros={[
          { valor: pesquisas.length, rotulo: 'trabalhos de pesquisa' },
          { valor: extensao.length, rotulo: 'ações de extensão' },
        ]}
      />
      <section aria-label="Linhas de pesquisa" className="px-3 pt-10 sm:px-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-2">
            {perfil.areas.map((a) => (
              <li key={a} className="rounded-full border border-borda px-3 py-1 text-sm">
                {a}
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 flex-wrap gap-3">
            <BotaoLink href={perfil.redes.lattes} seta>
              Currículo Lattes
            </BotaoLink>
            <BotaoLink href={perfil.redes.orcid} variante="contorno">
              ORCID
            </BotaoLink>
          </div>
        </div>
      </section>
      <Pesquisa semCabecalho trabalhos={trabalhos} areas={perfil.areas} lattes={perfil.redes.lattes} orcid={perfil.redes.orcid} />
      <section aria-label="Extensão" className="px-3 pt-6 sm:px-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <TituloSecao
            rotulo="Extensão"
            numero={2}
            titulo="Tecnologia que sai"
            destaque="da sala de aula."
            descricao="Cursos e oficinas abertos à comunidade, e ações de extensão do Campus Breves."
          />
        </div>
      </section>
      <Pesquisa
        semCabecalho
        id="extensao"
        rotulo="Extensão"
        categorias={['Extensão']}
        trabalhos={trabalhos}
        areas={perfil.areas}
        lattes={perfil.redes.lattes}
        orcid={perfil.redes.orcid}
      />
      <ProximaPagina atual="/pesquisa" />
    </>
  );
}
