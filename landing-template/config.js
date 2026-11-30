/* =====================================================================
   CONFIG.JS — o ÚNICO arquivo que você edita para cada novo cliente.
   Preencha tudo abaixo, troque as fotos em /assets e publique.
   Depois de editar, rode:  node scripts/sync-meta.js
   (atualiza título, descrição e prévia do WhatsApp/Google no HTML)
   ===================================================================== */
window.SITE_CONFIG = {

  /* ---------- 1) MARCA ---------- */
  brand: {
    name: "Studio Bela Vista",                 // Nome do comércio
    niche: "Salão de Beleza",                  // Nicho / tipo de negócio
    slogan: "Cabelo, unhas e autoestima em um só lugar.",
    city: "São Paulo - SP"                     // Cidade (aparece no título do Google)
  },

  /* ---------- 2) CORES (use #hex com bom contraste com branco) ---------- */
  theme: {
    primary: "#0f766e",    // botões e destaques
    accent: "#f59e0b",     // detalhes
    whatsapp: "#128c4a"    // verde do botão de WhatsApp (já tem contraste ok)
  },

  /* ---------- 3) SEO / PRÉVIA DO LINK ---------- */
  seo: {
    url: "https://www.seudominio.com.br",      // sem barra no final
    title: "",                                 // vazio = gera "Nome | Nicho em Cidade"
    description: "",                           // vazio = usa o slogan
    ogImage: "assets/og.jpg"                   // 1200x630, JPG/PNG (WhatsApp não lê SVG)
  },

  /* ---------- 4) PRIMEIRA DOBRA (HERO) ---------- */
  hero: {
    title: "Seu cabelo e suas unhas em boas mãos, pertinho de você",
    highlight: "boas mãos",                    // trecho do título com marca-texto animado (opcional; copie igual ao título)
    subtitle: "Atendimento com hora marcada, produtos profissionais e resultado que você vê no espelho.",
    image: "assets/hero.jpg",                  // troque o arquivo (4:3, ~1200x900, até 150 KB)
    imageAlt: "Fachada e ambiente do Studio Bela Vista",
    ctaLabel: "Agendar pelo WhatsApp",         // botão principal
    secondaryLabel: "Enviar e-mail",           // botão secundário
    badges: [                                  // até 3 selos curtos
      "Hora marcada, sem espera",
      "+8 anos no bairro",
      "Produtos profissionais"
    ]
  },

  /* ---------- 5) NOSSA HISTÓRIA ---------- */
  story: {
    title: "Nossa história",
    paragraphs: [
      "O Studio Bela Vista nasceu em 2017, do sonho da Ana de ter um espaço onde toda cliente fosse tratada pelo nome e saísse sorrindo.",
      "Começamos com duas cadeiras e hoje somos uma equipe de seis profissionais, sempre estudando as técnicas mais novas para cuidar de você com carinho e qualidade.",
      "Nosso diferencial é simples: escutar você, indicar o que realmente combina com o seu estilo e entregar o que prometemos."
    ],
    image: "assets/story.jpg",                 // foto do dono(a) ou da equipe (quadrada)
    imageAlt: "Ana, fundadora, com a equipe do Studio Bela Vista",
    highlights: [                              // números de destaque (opcional, até 3)
      { value: "8+", label: "anos de história" },
      { value: "2.500+", label: "clientes atendidas" },
      { value: "4,9", label: "nota no Google" }
    ]
  },

  /* ---------- 6) SERVIÇOS / PRODUTOS (3 a 6 itens) ---------- */
  services: {
    title: "Nossos serviços",
    subtitle: "Escolha o que você precisa e chame no WhatsApp com a mensagem já pronta.",
    items: [
      { icon: "✂️", title: "Corte e escova", description: "Corte sob medida para o seu rosto e escova com acabamento profissional.", price: "a partir de R$ 70" },
      { icon: "🎨", title: "Coloração e mechas", description: "Cor com cuidado e proteção dos fios, do natural ao ousado.", price: "a partir de R$ 150" },
      { icon: "💅", title: "Manicure e pedicure", description: "Unhas impecáveis, esmaltação em gel e muito capricho na higiene.", price: "a partir de R$ 45" },
      { icon: "💧", title: "Hidratação e tratamentos", description: "Recupere brilho e maciez com tratamentos para cada tipo de cabelo.", price: "a partir de R$ 90" },
      { icon: "👰", title: "Penteados para eventos", description: "Penteado e make para festas, formaturas e casamentos.", price: "sob consulta" },
      { icon: "✨", title: "Design de sobrancelhas", description: "Sobrancelhas harmoniosas, valorizando o seu olhar.", price: "a partir de R$ 35" }
    ]
  },

  /* ---------- 7) AVALIAÇÕES (cole 3 avaliações REAIS do Google) ----------
     ATENÇÃO: os textos abaixo são só exemplo. Nunca publique avaliações
     inventadas: copie de verdade do Google Meu Negócio do cliente. */
  reviews: {
    title: "O que dizem nossas clientes",
    summary: { show: true, rating: 4.9, count: 120 },   // nota e total do Google
    googleLink: "",                                      // link "ver todas" (opcional)
    items: [
      { name: "Mariana S.", stars: 5, when: "há 2 semanas", text: "EXEMPLO — substitua por uma avaliação real. Atendimento excelente e pontual." },
      { name: "Carla P.", stars: 5, when: "há 1 mês", text: "EXEMPLO — substitua por uma avaliação real. Saí apaixonada pelo resultado." },
      { name: "Juliana R.", stars: 5, when: "há 3 meses", text: "EXEMPLO — substitua por uma avaliação real. Ambiente limpo e equipe atenciosa." }
    ]
  },

  /* ---------- 8) LOCALIZAÇÃO E HORÁRIOS ---------- */
  location: {
    title: "Onde estamos",
    address: "Rua das Flores, 123 - Jardim Bela Vista, São Paulo - SP, 01000-000",
    mapsLink: "",     // link "Como chegar" (vazio = gerado a partir do endereço)
    mapsEmbed: "",    // vazio = mapa gerado a partir do endereço. Ou cole o src do
                      // iframe: Google Maps > Compartilhar > Incorporar um mapa
    timezone: "America/Sao_Paulo",
    // days: 0=Dom 1=Seg 2=Ter 3=Qua 4=Qui 5=Sex 6=Sáb. open:null = fechado
    hours: [
      { label: "Segunda a sexta", days: [1, 2, 3, 4, 5], open: "09:00", close: "19:00" },
      { label: "Sábado", days: [6], open: "09:00", close: "17:00" },
      { label: "Domingo", days: [0], open: null, close: null }
    ],
    note: "Atendemos com hora marcada. Chame no WhatsApp!"
  },

  /* ---------- 9) CONTATO ---------- */
  contact: {
    whatsapp: "5511999999999",                 // DDI+DDD+número, só dígitos
    whatsappMessage: "Olá! Vim pelo site e gostaria de agendar um horário.",
    email: "seuemail@gmail.com",
    emailSubject: "Agendamento / Dúvida - vim pelo site",
    emailBody: "Olá! Gostaria de agendar um horário ou tirar uma dúvida.\n\nNome:\nServiço desejado:\nMelhor dia e horário:",
    // "auto": celular abre o app de e-mail (mailto) e computador abre o Gmail no navegador
    // "mailto": sempre mailto | "gmail": sempre Gmail no navegador
    emailMode: "auto",
    instagram: ""                              // @usuario (opcional, aparece no rodapé)
  },

  /* ---------- 10) RODAPÉ ---------- */
  footer: {
    credit: { text: "Site criado por Seu Nome", url: "" }   // deixe text vazio para ocultar
  }
};
