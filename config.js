/* ==========================================================
   CONFIG.JS — ÚNICO ARQUIVO QUE VOCÊ EDITA PARA CADA CLIENTE
   Troque os textos abaixo, coloque as fotos na mesma pasta
   (hero.jpg, historia.jpg) e o site está pronto.
   ========================================================== */

const SITE = {
  /* ---------- 1. IDENTIDADE ---------- */
  nome: "Barbearia Modelo",
  nicho: "Barbearia",              // usado no título do Google e nas mensagens
  cidade: "São Paulo - SP",
  slogan: "Corte de respeito, sem fila e sem enrolação.",

  /* ---------- 2. PRIMEIRA DOBRA (HERO) ---------- */
  heroTitulo: "O corte que você quer, na hora marcada.",
  heroSubtitulo: "Barba, cabelo e acabamento com quem entende. Agende em 1 minuto pelo WhatsApp.",
  ctaPrincipal: "Agendar no WhatsApp",
  fotoHero: "hero.jpg",             // foto real da fachada/equipe (vertical ou quadrada funciona melhor)

  /* ---------- 3. NOSSA HISTÓRIA ---------- */
  historiaTitulo: "Começou com uma cadeira e muita vontade de atender bem",
  historia: [
    "Abrimos as portas em 2016, num ponto pequeno do bairro, com uma ideia simples: tratar cada cliente como se fosse o único do dia.",
    "Hoje somos uma equipe de quatro profissionais, mas o combinado continua o mesmo: horário respeitado, material esterilizado e um acabamento que você nota no espelho."
  ],
  diferenciais: [
    "Atendimento com hora marcada",
    "Materiais esterilizados a cada cliente",
    "Profissionais com mais de 8 anos de experiência"
  ],
  fotoHistoria: "historia.jpg",     // foto do dono ou da equipe
  legendaFoto: "Carlos e equipe",   // aparece sobre a foto (deixe "" para esconder)

  /* ---------- 4. SERVIÇOS / PRODUTOS (3 a 6) ---------- */
  servicosTitulo: "O que fazemos",
  servicos: [
    { icone: "✂️", nome: "Corte masculino",   descricao: "Máquina ou tesoura, do clássico ao degradê.", preco: "R$ 45" },
    { icone: "🧔", nome: "Barba completa",    descricao: "Toalha quente, navalha e hidratação.",         preco: "R$ 35" },
    { icone: "💈", nome: "Corte + barba",     descricao: "O combo mais pedido, com desconto.",           preco: "R$ 70" },
    { icone: "👦", nome: "Corte infantil",    descricao: "Paciência e capricho com os pequenos.",         preco: "R$ 35" },
    { icone: "🎨", nome: "Pigmentação",       descricao: "Disfarça falhas e realça o desenho.",          preco: "A partir de R$ 40" },
    { icone: "🧴", nome: "Hidratação capilar", descricao: "Cabelo forte e brilhante em 20 minutos.",     preco: "R$ 30" }
  ],
  ctaServico: "Pedir pelo WhatsApp",  // texto do link em cada card

  /* ---------- 5. AVALIAÇÕES (use avaliações reais do Google) ---------- */
  avaliacoesTitulo: "Quem vem, volta",
  notaGoogle: "4,9",
  totalAvaliacoes: 127,
  linkAvaliacoes: "https://www.google.com/maps",  // link da ficha no Google (deixe "" para esconder)
  avaliacoes: [
    { nome: "Rafael M.",  quando: "há 2 semanas", texto: "Melhor barbearia da região. Cheguei no horário e já fui atendido, corte impecável." },
    { nome: "João Pedro", quando: "há 1 mês",     texto: "Levo meu filho e eu mesmo. Os dois saem satisfeitos, ambiente limpo e atendimento nota 10." },
    { nome: "Lucas S.",   quando: "há 3 meses",   texto: "Agendei pelo WhatsApp em um minuto. Barba perfeita, preço justo. Já virei cliente fixo." }
  ],

  /* ---------- 6. LOCALIZAÇÃO E HORÁRIOS ---------- */
  endereco: {
    rua: "Rua das Palmeiras, 123",
    bairro: "Centro",
    cidade: "São Paulo - SP",
    cep: "01000-000"
  },
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Rua+das+Palmeiras+123+Sao+Paulo",
  // No Google Maps: Compartilhar > Incorporar um mapa > copie SÓ o valor do src="..."
  mapsEmbed: "",

  // Sempre 7 itens, começando no DOMINGO. Use abre/fecha null para "Fechado".
  horarios: [
    { dia: "Domingo", abre: null,    fecha: null },
    { dia: "Segunda", abre: "09:00", fecha: "19:00" },
    { dia: "Terça",   abre: "09:00", fecha: "19:00" },
    { dia: "Quarta",  abre: "09:00", fecha: "19:00" },
    { dia: "Quinta",  abre: "09:00", fecha: "19:00" },
    { dia: "Sexta",   abre: "09:00", fecha: "20:00" },
    { dia: "Sábado",  abre: "08:00", fecha: "17:00" }
  ],

  /* ---------- 7. CONTATO ---------- */
  whatsapp: "5511999999999",        // só números, com 55 + DDD (ex.: 5511987654321)
  mensagemWhatsapp: "Olá! Vi o site da Barbearia Modelo e gostaria de agendar um horário.",
  email: "contato@seudominio.com.br",
  assuntoEmail: "Agendamento - pedido pelo site",
  corpoEmail: "Olá! Gostaria de agendar um horário.\n\nNome:\nServiço:\nMelhor dia e horário:\n",
  instagram: "",                    // ex.: "https://instagram.com/barbeariamodelo" ("" esconde)

  /* ---------- 8. VISUAL (cores em hexadecimal) ---------- */
  cores: {
    principal: "#0E7C66",   // destaques, ícones
    escura:    "#10231F",   // hero, rodapé, textos
    destaque:  "#F2B134",   // estrelas e selo "aberto agora"
    fundoClaro:"#F5F8F7",   // fundo das seções alternadas
    whatsapp:  "#12803F"    // botão do WhatsApp (mantenha escuro para contraste do texto branco)
  },

  /* ---------- 9. RODAPÉ ---------- */
  creditos: ""                      // ex.: "Site por Seu Nome" ("" esconde)
};
