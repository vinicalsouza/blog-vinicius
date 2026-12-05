// Menu mobile
document.querySelectorAll(".menu-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var links = document.querySelector(".nav-links");
    if (links) links.classList.toggle("open");
  });
});

// Formulário de captura (demonstração, sem backend)
document.querySelectorAll(".capture-form").forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = form.parentElement.querySelector(".form-msg");
    if (msg) msg.textContent = "Obrigado! Em breve você receberá o conteúdo no seu e-mail. 🙏";
    form.reset();
  });
});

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
