// Menu mobile
document.querySelectorAll(".menu-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var links = document.querySelector(".nav-links");
    if (links) links.classList.toggle("open");
  });
});

// Formulário de captura: envio real via FormSubmit para o Gmail do autor (sem interceptação)

// Barra de progresso de leitura (páginas de artigo)
var progress = document.querySelector(".progress");
if (progress) {
  window.addEventListener("scroll", function () {
    var h = document.documentElement;
    var total = h.scrollHeight - h.clientHeight;
    var pct = total > 0 ? (h.scrollTop / total) * 100 : 0;
    progress.style.width = pct + "%";
  }, { passive: true });
}
