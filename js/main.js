/* ano no rodapé */
const spanAno = document.getElementById("ano-atual");
if(spanAno) spanAno.textContent = new Date().getFullYear();

/* controle do menu mobile */
const btnMobile = document.getElementById("menu-mobile");
const navMobile = document.getElementById("navegacao-mobile");
if(btnMobile && navMobile){
  btnMobile.addEventListener("click", ()=>{
    const aberto = navMobile.style.display === "flex";
    navMobile.style.display = aberto ? "none" : "flex";
    btnMobile.setAttribute("aria-expanded", (!aberto).toString());
  });
}

/* marcar link ativo pelo pathname */
(function(){
  const links = document.querySelectorAll('#navegacao-principal a, #navegacao-mobile a');
  const atual = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a=>{
    const href = a.getAttribute('href');
    if(href === atual) a.classList.add('ativo');
  });
})();
