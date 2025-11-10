(function(){
  const elTelefone = document.getElementById('campo-telefone');
  const elEmail    = document.getElementById('campo-email');
  const elNome     = document.getElementById('campo-nome');

  /* ---------------------------
     Helpers
  ----------------------------*/
  const somenteDigitos = (v) => (v || '').replace(/\D/g, '');
  const setAriaInvalid = (el, invalido) => {
    if(!el) return;
    if(invalido) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  };

  /* ---------------------------
     Telefone (BR)
  ----------------------------*/
  function mascaraTelefone(valor){
    const d = somenteDigitos(valor).slice(0, 11); // limita a 11 dígitos
    if(d.length <= 2) return d;
    if(d.length <= 6) return `(${d.slice(0,2)}) ${d.slice(2)}`;
    if(d.length <= 10) return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`; // fixo: 10 dígitos
    return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`; // celular: 11 dígitos
  }

  function telefoneValido(valor){
    const d = somenteDigitos(valor);
    // Aceita 10 (fixo) ou 11 (celular) dígitos + DDD
    return d.length === 10 || d.length === 11;
  }

  if(elTelefone){
    // Bloqueia caracteres não numéricos
    elTelefone.addEventListener('keypress', (e)=>{
      const k = e.key;
      if(!/[0-9]/.test(k) && !['Backspace','Delete','ArrowLeft','ArrowRight','Tab','Home','End'].includes(k)){
        e.preventDefault();
      }
    });

    // Aplica máscara enquanto digita
    const aplicarMascaraTelefone = ()=>{
      const pos = elTelefone.selectionStart;
      elTelefone.value = mascaraTelefone(elTelefone.value);
      // marca erro se estiver vazio ou inválido ao sair do campo
      setAriaInvalid(elTelefone, elTelefone.value.trim() !== '' && !telefoneValido(elTelefone.value));
      // (opcional) poderíamos tentar restaurar cursor, mas para simplicidade deixamos o padrão
    };
    elTelefone.addEventListener('input', aplicarMascaraTelefone);

    // Validação em blur
    elTelefone.addEventListener('blur', ()=>{
      const invalido = elTelefone.value.trim() !== '' && !telefoneValido(elTelefone.value);
      setAriaInvalid(elTelefone, invalido);
      if(!invalido && elTelefone.value.trim() !== ''){
        // normaliza máscara final
        elTelefone.value = mascaraTelefone(elTelefone.value);
      }
    });
  }

  /* ---------------------------
     Email
  ----------------------------*/
  const REG_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  function emailValido(v){
    return REG_EMAIL.test((v || '').trim());
  }

  if(elEmail){
    elEmail.addEventListener('input', ()=>{
      // Atualiza validade conforme digita
      const v = elEmail.value;
      const ok = v.trim() === '' ? true : emailValido(v);
      setAriaInvalid(elEmail, !ok);
      // Sinaliza também para a API de validação nativa do browser
      elEmail.setCustomValidity(ok ? '' : 'E-mail inválido');
    });

    elEmail.addEventListener('blur', ()=>{
      const v = elEmail.value;
      const ok = v.trim() !== '' && emailValido(v);
      setAriaInvalid(elEmail, !ok);
      elEmail.setCustomValidity(ok ? '' : 'E-mail inválido');
    });
  }

  /* ---------------------------
     Nome (apenas letras e espaços)
  ----------------------------*/
  if(elNome){
    elNome.addEventListener('input', ()=>{
      const limpo = elNome.value
        .replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s]/g, '')
        .replace(/\s{2,}/g, ' ');
      if(limpo !== elNome.value) elNome.value = limpo;
      setAriaInvalid(elNome, elNome.value.trim() === '');
    });
    elNome.addEventListener('blur', ()=>{
      setAriaInvalid(elNome, elNome.value.trim() === '');
    });
  }

  /* ---------------------------
     Integração com o <form> para feedback
  ----------------------------*/
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      
      const nomeOK = elNome && elNome.value.trim().length > 0;
      const telOK  = elTelefone && telefoneValido(elTelefone.value);
      const emOK   = elEmail && emailValido(elEmail.value);
      const msgEl  = document.getElementById('campo-mensagem');
      const msgOK  = msgEl && msgEl.value.trim().length > 0;

      setAriaInvalid(elNome, !nomeOK);
      setAriaInvalid(elTelefone, !telOK);
      setAriaInvalid(elEmail, !emOK);
      if(msgEl) setAriaInvalid(msgEl, !msgOK);

      if(!(nomeOK && telOK && emOK && msgOK)){
        e.preventDefault();
      }
    });
  }
})();
