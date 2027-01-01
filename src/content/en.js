export default {
  lang: 'en',
  titulo: 'Felipe Koji Nakamura',
  tituloPagina: 'Felipe Koji Nakamura | Industrial automation and 3D printing',
  descricao: 'Industrial automation and 3D printing in Pindamonhangaba, Brazil. What I study, what I build and what I did before.',
  pular: 'Skip to content',
  idioma: { href: '/', rotulo: 'PT', lang: 'pt-BR', nome: 'Ver em português' },
  comando: 'whoami',
  fotoAlt: 'Felipe smiling in the workshop, with 3D printers behind him',
  apresentacao: 'I work with industrial automation and 3D printing in Pindamonhangaba, Brazil. I founded NeoVale 3D in 2025.',
  agora: {
    titulo: 'now',
    neovale: 'founder. More than 130 orders delivered and more than 10 companies served.',
    itens: [
      'Industrial Mechatronics at SENAI (2025–2027).',
      'Management Processes at IFSP (2026–2027).',
    ],
  },
  projetos: {
    titulo: 'projects',
    itens: [
      {
        nome: 'Less waste in multicolor printing',
        texto: 'Undergraduate research on the filament wasted in FDM printing. I compared five multicolor printers and presented it at the III UniSENAI-SP Congress in December 2026.',
        pontos: [
          'Reorienting the part cut waste by 87.9% to 98.2%.',
          'Combining slicer settings: up to 56% less waste and 38.2% less time.',
          'These are slicer estimates. They still need to be checked by printing and weighing.',
        ],
        tags: ['research', 'FDM', 'SENAI'],
        fotos: [
          ['/img/poster.webp', 'Felipe next to the research poster'],
          ['/img/falando.webp', 'Felipe explaining the research in a classroom'],
          ['/img/conclusao.webp', 'Felipe presenting the conclusions of the research'],
        ],
      },
      {
        nome: 'Heated print chamber',
        texto: 'A standalone module that heats the Anycubic Kobra S1 chamber and holds the temperature, with over-temperature protection. The goal is less warping and cracking in ABS and ASA.',
        tags: ['ESP32', 'SAGA SENAI', 'in progress'],
      },
      {
        nome: 'Filament cabinet',
        texto: 'An insulated, temperature-controlled cabinet to dry and store several spools at once, with a preset for each material.',
        tags: ['drying', 'SAGA SENAI', 'in progress'],
      },
      {
        nome: 'Pricing app',
        texto: 'Works out the price of printing jobs, counting failure risk, machine time and payment fees.',
        tags: ['software', 'NeoVale'],
      },
      {
        nome: 'Scuderia Power UP (STEM Racing)',
        texto: 'I print the car parts and mentor the team in 3D printing.',
        tags: ['mentoring', 'student team'],
      },
    ],
  },
  antes: {
    titulo: 'before',
    itens: [
      ['2024–2026', 'Training for São Paulo Skills, in Industrial Control.'],
      ['2024–2025', 'Apprentice at Volkswagen and Maintenance Electrician course at SENAI.'],
      ['2022–2024', 'IT technician course at Senac.'],
      ['2022–2024', 'TicoTech: robotics, Arduino and IoT classes for more than 30 students from 3 schools.'],
      ['2021–2024', 'Volunteer in Mozilla support.'],
      ['2021–2023', 'Translator for Fedora, from English into Portuguese.'],
    ],
  },
  fora: { titulo: 'outside work', texto: 'I run and play chess.' },
  contato: { titulo: 'contact' },
  codigo: 'Source on GitHub',
};
