export default {
  lang: 'pt-BR',
  titulo: 'Felipe Koji Nakamura',
  tituloPagina: 'Felipe Koji Nakamura | Automação industrial e impressão 3D',
  descricao: 'Automação industrial e impressão 3D em Pindamonhangaba. Estudos, projetos e o que fiz antes.',
  pular: 'Pular para o conteúdo',
  idioma: { href: '/en/', rotulo: 'EN', lang: 'en', nome: 'Read in English' },
  comando: 'whoami',
  fotoAlt: 'Felipe sorrindo na oficina, com impressoras 3D ao fundo',
  apresentacao: 'Trabalho com automação industrial e impressão 3D em Pindamonhangaba. Em 2025 fundei a NeoVale 3D.',
  agora: {
    titulo: 'agora',
    neovale: 'fundador. Mais de 130 pedidos entregues e mais de 10 empresas atendidas.',
    itens: [
      'Mecatrônica Industrial no SENAI (2025–2027).',
      'Processos Gerenciais no IFSP (2026–2027).',
    ],
  },
  projetos: {
    titulo: 'projetos',
    itens: [
      {
        nome: 'Menos resíduo na impressão multicor',
        texto: 'Iniciação científica sobre o filamento desperdiçado em impressão FDM. Comparei cinco impressoras multicor e apresentei no III Congresso UniSENAI-SP, em dezembro de 2026.',
        pontos: [
          'Reorientar a peça cortou de 87,9% a 98,2% do resíduo.',
          'Combinando ajustes do fatiador: até 56% menos resíduo e 38,2% menos tempo.',
          'São estimativas dos fatiadores. Falta validar imprimindo e pesando.',
        ],
        tags: ['pesquisa', 'FDM', 'SENAI'],
        fotos: [
          ['/img/poster.webp', 'Felipe ao lado do pôster da pesquisa'],
          ['/img/falando.webp', 'Felipe explicando a pesquisa na sala'],
          ['/img/conclusao.webp', 'Felipe apresentando a conclusão da pesquisa'],
        ],
      },
      {
        nome: 'Câmara de impressão aquecida',
        texto: 'Módulo independente que aquece a câmara da Anycubic Kobra S1 e segura a temperatura, com proteção contra sobretemperatura. A ideia é reduzir empenamento e trincas em ABS e ASA.',
        tags: ['ESP32', 'SAGA SENAI', 'em desenvolvimento'],
      },
      {
        nome: 'Armário para filamento',
        texto: 'Gabinete com isolamento e controle de temperatura para secar e guardar vários rolos ao mesmo tempo, com um ajuste pronto para cada material.',
        tags: ['secagem', 'SAGA SENAI', 'em desenvolvimento'],
      },
      {
        nome: 'App de preços',
        texto: 'Calcula o preço de serviços de impressão, contando risco de falha, ocupação das máquinas e taxas de pagamento.',
        tags: ['software', 'NeoVale'],
      },
      {
        nome: 'Scuderia Power UP (STEM Racing)',
        texto: 'Imprimo as peças do carro e faço a mentoria de impressão 3D.',
        tags: ['mentoria', 'equipe estudantil'],
      },
    ],
  },
  antes: {
    titulo: 'antes',
    itens: [
      ['2024–2026', 'Treinamento para a São Paulo Skills, em Controle Industrial.'],
      ['2024–2025', 'Jovem aprendiz na Volkswagen e curso de Eletricista de Manutenção no SENAI.'],
      ['2022–2024', 'Técnico em Informática no Senac.'],
      ['2022–2024', 'TicoTech: aulas de robótica, Arduino e IoT para mais de 30 alunos de 3 escolas.'],
      ['2021–2024', 'Voluntário no suporte da Mozilla.'],
      ['2021–2023', 'Tradutor no Fedora, do inglês para o português.'],
    ],
  },
  fora: { titulo: 'fora do trabalho', texto: 'Corro e jogo xadrez.' },
  contato: { titulo: 'contato' },
  codigo: 'Código no GitHub',
};
