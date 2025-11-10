(function(){
  const CHAVE = "preferencia-tema";
  const raiz = document.documentElement;
  const botao = document.getElementById("botao-tema");

  function temaAtual(){
    return localStorage.getItem(CHAVE) || "escuro";
  }
  function aplicarTema(tema){
    raiz.setAttribute("data-tema", tema === "claro" ? "claro" : "escuro");
    localStorage.setItem(CHAVE, tema);
    if(botao) botao.setAttribute("aria-label", `Alternar para tema ${tema === "claro" ? "escuro" : "claro"}`);
  }

  aplicarTema(temaAtual());
  if(botao){
    botao.addEventListener("click", ()=>{
      const proximo = temaAtual() === "claro" ? "escuro" : "claro";
      aplicarTema(proximo);
    });
  }
})();
