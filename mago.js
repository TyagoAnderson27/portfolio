// Entrada com a logo e cena do mago controlada pela rolagem.
(function () {
  const $ = (s) => document.querySelector(s);
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Quadros do vídeo ----------
  const TOTAL_QUADROS = 121;
  const CORTE = 0.1; // corta 10% de cada borda para esconder as marcas d'água do Kling
  const pasta = innerWidth < 768 ? "mobile" : "desktop";
  const caminhoDoQuadro = (i) => "image/mago/" + pasta + "/f_" + String(i + 1).padStart(3, "0") + ".webp";

  // ---------- Entrada ----------
  const body = document.body;
  const entrada = $("#entrada");
  const botao = $("#entrar");
  const anel = $("#anelCarga");
  const dica = $("#entradaDica");
  const CIRCUNFERENCIA = 2 * Math.PI * 56;

  $("#entradaNome").textContent = PERFIL.nome.toLowerCase().replace(/\s+/g, "_");
  document.querySelector(".cena-selo").textContent = PERFIL.nome.toLowerCase().replace(/\s+/g, "_");

  anel.style.strokeDasharray = CIRCUNFERENCIA;
  anel.style.strokeDashoffset = CIRCUNFERENCIA;

  // A entrada dura pelo menos este tempo, mesmo se os quadros carregarem antes
  const TEMPO_MINIMO = 5000;
  const LIMITE_CONEXAO_LENTA = 10000; // depois disso libera mesmo sem todos os quadros
  const inicio = performance.now();
  let pronto = false;

  const mostrarCarga = (fracao) => {
    anel.style.strokeDashoffset = CIRCUNFERENCIA * (1 - fracao);
    if (fracao < 1) {
      dica.textContent = "carregando " + Math.floor(fracao * 100) + "%";
      return;
    }
    pronto = true;
    dica.textContent = "clique na logo para entrar";
    botao.classList.add("pronto");
  };

  const animarCarga = (agora) => {
    const decorrido = agora - inicio;
    const real = decorrido > LIMITE_CONEXAO_LENTA ? 1 : carregados / TOTAL_QUADROS;
    const tempo = reduz ? 1 : Math.min(decorrido / TEMPO_MINIMO, 1);
    const suave = 1 - Math.pow(1 - tempo, 2); // começa rápido e desacelera no fim
    mostrarCarga(Math.min(real, suave));
    if (!pronto) requestAnimationFrame(animarCarga);
  };

  let entrou = false;
  const entrar = (semAnimacao) => {
    if (entrou) return;
    if (!pronto && !semAnimacao) return;
    entrou = true;
    window.scrollTo(0, 0);
    const concluir = () => {
      body.classList.remove("na-entrada", "entrando");
      entrada.hidden = true;
    };
    if (semAnimacao || reduz) return concluir();
    body.classList.add("entrando");
    setTimeout(concluir, 900);
  };
  botao.addEventListener("click", () => entrar(false));

  // Link direto para uma janela (ex.: .../#projetos) pula a entrada
  if (location.hash && $("#painel-" + location.hash.slice(1))) entrar(true);

  // ---------- Carregamento dos quadros ----------
  const quadros = [];
  let carregados = 0;
  let desenhado = -1;
  for (let i = 0; i < TOTAL_QUADROS; i++) {
    const img = new Image();
    img.decoding = "async";
    img.onload = img.onerror = () => {
      carregados++;
      desenhado = -1;
    };
    img.src = caminhoDoQuadro(i);
    quadros.push(img);
  }
  requestAnimationFrame(animarCarga);

  // ---------- Cena ----------
  const cena = $("#cena");
  const canvas = $("#quadros");
  const ctx = canvas.getContext("2d");
  const textos = Array.from(document.querySelectorAll(".cena-texto"));
  let atual = 0;

  const ajustarTamanho = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    desenhado = -1;
  };

  const quadroPronto = (indice) => {
    for (let i = indice; i >= 0; i--) {
      if (quadros[i].complete && quadros[i].naturalWidth) return quadros[i];
    }
    return null;
  };

  const desenhar = (indice) => {
    const img = quadroPronto(indice);
    if (!img) return;
    const sx = img.naturalWidth * CORTE;
    const sy = img.naturalHeight * CORTE;
    const sw = img.naturalWidth - sx * 2;
    const sh = img.naturalHeight - sy * 2;
    const escala = Math.max(canvas.width / sw, canvas.height / sh);
    const dw = sw * escala;
    const dh = sh * escala;
    ctx.drawImage(img, sx, sy, sw, sh, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
  };

  const opacidade = (p, inicio, fim) => {
    const transicao = 0.07;
    const entradaTexto = Math.min(Math.max((p - inicio) / transicao, 0), 1);
    const saida = Math.min(Math.max((fim - p) / transicao, 0), 1);
    return Math.min(entradaTexto, saida);
  };

  const quadro = () => {
    const caixa = cena.getBoundingClientRect();
    if (caixa.bottom > 0) {
      const p = Math.min(Math.max(-caixa.top / (caixa.height - innerHeight), 0), 1);
      const alvo = p * (TOTAL_QUADROS - 1);
      atual = reduz ? alvo : atual + (alvo - atual) * 0.14;
      const indice = Math.round(atual);
      if (indice !== desenhado) {
        desenhar(indice);
        desenhado = indice;
      }
      textos.forEach((el) => {
        const o = opacidade(p, +el.dataset.inicio, +el.dataset.fim);
        el.style.opacity = o;
        el.style.transform = reduz ? "" : "translateY(" + (1 - o) * 30 + "px)";
        el.classList.toggle("visivel", o > 0.5);
      });
    }
    requestAnimationFrame(quadro);
  };

  window.addEventListener("resize", ajustarTamanho);
  ajustarTamanho();
  requestAnimationFrame(quadro);
})();
