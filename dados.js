// ---- Seus dados: edite aqui. Tudo que está com "TROQUE" é exemplo. ----
const PERFIL = {
  nome: "Tiago Anderson Alves Ferreira",                          // TROQUE: nome completo
  whatsapp: "5585982168707",                 // TROQUE: código do país + DDD + número, só dígitos
  email: "tiagoandersongfk@gmail.com",             // TROQUE
  github: "https://github.com/TyagoAnderson27",
  linkedin: "https://linkedin.com/in/tiagoandersonalvesferreira2708",                              // TROQUE: link do perfil. Deixe "" para ocultar
  disponivel: true                           // true acende a lâmpada "Aberto a oportunidades"
};
const PROJETOS = [
  {
    titulo: "Landing page para loja de maquiagem",
    resumo: "Landing page com catálogo e sacolinha: a cliente escolhe os produtos, vê o total na hora e envia o pedido pronto pelo WhatsApp. Tem vídeo de make em 3 passos, kit com um toque, horário de funcionamento ao vivo e mapa. Marca fictícia, feita como modelo para lojas de bairro.",
    tecnologias: ["HTML", "CSS", "JavaScript", "Landing page", "SEO local"],
    site: "https://tyagoanderson27.github.io/portfolio/demos/bella-make/",
    imagem: "image/projetos/landing-bella-make.png"
  },
  {
    titulo: "Agenda online para barbearia",
    resumo: "Sistema de agendamento com painel de administração e aplicativo instalável. O cliente escolhe serviço, barbeiro e horário, e a barbearia confirma pelo WhatsApp.",
    tecnologias: ["HTML", "CSS", "JavaScript", "Firebase", "PWA"],
    site: "https://tyagoanderson27.github.io/barbearia-t2/",
    imagem: "image/projetos/barbearia.png",
  },
  {
    titulo: "Sistema de gerenciamento PWA",
    resumo: "Aplicativo instalável para restaurantes: mesas, comandas, conta, estoque com custo e faturamento mensal. Funciona sem internet e sincroniza entre vários celulares, com login de dono e de equipe.",
    tecnologias: ["JavaScript", "PWA", "Firebase", "Firestore", "HTML", "CSS"],
    site: "https://tyagoanderson27.github.io/sistema-gerenciamento-pwa/",
    codigo: "",
    imagem: "image/projetos/sistema-gerenciamento.png"
  },
  {
    titulo: "Convite de casamento digital",
    resumo: "Convite em uma página com tema de fantasia medieval: selo de cera que se parte, anel de ouro em 3D com os nomes em escrita élfica que brilham com o cursor, contagem regressiva, mapa que se desenha na rolagem e confirmação de presença pelo WhatsApp.",
    tecnologias: ["HTML", "CSS", "JavaScript", "WebGL", "SVG"],
    site: "https://tyagoanderson27.github.io/convite-casamento/?vitrine",
    codigo: "https://github.com/TyagoAnderson27/convite-casamento",
    imagem: "image/projetos/convite-casamento.jpg"
  }
];