/* Texto digitando */
(function(){
  const el = document.querySelector("[data-digitar]");
  if(!el) return;

  const palavras = (el.getAttribute("data-palavras") || "").split("|").map(s => s.trim()).filter(Boolean);
  if(!palavras.length) return;

  let i = 0, idx = 0, apagando = false;

  function tick(){
    const palavra = palavras[i] || "";
    if(apagando){
      idx--;
      el.textContent = palavra.slice(0, idx);
      if(idx <= 0){ apagando = false; i = (i+1) % palavras.length; setTimeout(tick, 300); return; }
      return setTimeout(tick, 40);
    }else{
      idx++;
      el.textContent = palavra.slice(0, idx);
      if(idx >= palavra.length){ apagando = true; return setTimeout(tick, 1200); }
      return setTimeout(tick, 70);
    }
  }
  tick();
})();

/* Revelar ao rolar*/
(function(){
  const itens = document.querySelectorAll(".revelar");
  if(!itens.length) return;

  const preferenciaReduzida = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(preferenciaReduzida){
    itens.forEach(i => i.classList.add("visivel"));
    return;
  }

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("visivel");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  itens.forEach(i => io.observe(i));
})();

/* Modal genérico */
(function(){
  function abrirModal(seletor){
    const modal = document.querySelector(seletor);
    if(!modal) return;
    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("aberto");
    // foco acessível
    const focavel = modal.querySelector("[data-fechar-modal]") || modal.querySelector("button, a, input, textarea, select");
    focavel && focavel.focus();
  }
  function fecharModal(modal){
    modal.setAttribute("aria-hidden", "true");
    modal.classList.remove("aberto");
  }

  document.querySelectorAll("[data-abrir-modal]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      abrirModal(btn.getAttribute("data-abrir-modal"));
    });
  });

  document.addEventListener("click", (ev)=>{
    const alvo = ev.target;
    if(alvo.matches("[data-fechar-modal]")){
      const modal = alvo.closest(".modal");
      modal && fecharModal(modal);
    }
    if(alvo.classList.contains("fundo-modal")){
      const modal = alvo.closest(".modal");
      modal && fecharModal(modal);
    }
  });

  document.addEventListener("keydown", (ev)=>{
    if(ev.key === "Escape"){
      document.querySelectorAll(".modal.aberto").forEach(m => fecharModal(m));
    }
  });
})();

/*Parallax leve no hero*/
(function(){
  const bloco = document.querySelector('[data-parallax]');
  if(!bloco) return;

  const prefereMenosMov = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(prefereMenosMov) return;

  const vel = parseFloat(bloco.getAttribute('data-velocidade') || '0.35');

  function atualizar(){
    const rect = bloco.getBoundingClientRect();
    const desloc = rect.top * vel; 
    bloco.style.setProperty('--parallax-y', `${desloc.toFixed(2)}px`);
    requestAnimationFrame(() => {}); 
  }

  // injeta uma regra leve para consumir a variável no ::before
  const estilo = document.createElement('style');
  estilo.textContent = `
    #secao-destaque::before{
      transform: translate3d(0, var(--parallax-y, 0), 0);
    }
  `;
  document.head.appendChild(estilo);

  // loop de scroll/resize
  const onScroll = () => { atualizar(); };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  // estado inicial
  atualizar();
})();
