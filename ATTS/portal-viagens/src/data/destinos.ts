import type { Destino } from '@/types/destino';

export const DESTINOS: Destino[] = [
  {
    id: 'rio-de-janeiro',
    nome: 'Rio de Janeiro',
    pais: 'Brasil',
    imagem:
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=900&q=80',
    descricao:
      'Praias icônicas, o Cristo Redentor e o Pão de Açúcar em uma das paisagens urbanas mais famosas do mundo.',
    melhorEpoca: 'Maio a Outubro',
    duracao: '5 dias',
  },
  {
    id: 'paris',
    nome: 'Paris',
    pais: 'França',
    imagem:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
    descricao:
      'A cidade luz reúne arte, gastronomia refinada, museus históricos e o charme inconfundível do rio Sena.',
    melhorEpoca: 'Abril a Junho',
    duracao: '6 dias',
  },
  {
    id: 'toquio',
    nome: 'Tóquio',
    pais: 'Japão',
    imagem:
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80',
    descricao:
      'Um contraste fascinante entre templos milenares, bairros futuristas, tecnologia de ponta e culinária marcante.',
    melhorEpoca: 'Março a Maio',
    duracao: '7 dias',
  },
  {
    id: 'lisboa',
    nome: 'Lisboa',
    pais: 'Portugal',
    imagem:
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=80',
    descricao:
      'Mirantes ensolarados, bondinhos amarelos, azulejos históricos e uma gastronomia acolhedora à beira do Tejo.',
    melhorEpoca: 'Maio a Setembro',
    duracao: '4 dias',
  },
  {
    id: 'machu-picchu',
    nome: 'Machu Picchu',
    pais: 'Peru',
    imagem:
      'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=900&q=80',
    descricao:
      'Cidadela inca preservada no alto dos Andes, cercada por montanhas impressionantes e história ancestral.',
    melhorEpoca: 'Maio a Setembro',
    duracao: '4 dias',
  },
  {
    id: 'santorini',
    nome: 'Santorini',
    pais: 'Grécia',
    imagem:
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80',
    descricao:
      'Casas brancas com cúpulas azuis voltadas para o mar Egeu e um dos pores do sol mais bonitos da Europa.',
    melhorEpoca: 'Junho a Setembro',
    duracao: '5 dias',
  },
];

export function buscarDestinoPorId(id: string): Destino | undefined {
  return DESTINOS.find((destino) => destino.id === id);
}
