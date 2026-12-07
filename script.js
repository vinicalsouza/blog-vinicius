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

// Botão "Ouvir" — leitura em voz alta do artigo (acessibilidade)
var ouvirBtn = document.querySelector(".btn-ouvir");
if (ouvirBtn) {
  if (!("speechSynthesis" in window)) {
    ouvirBtn.style.display = "none";
  } else {
    var falando = false;
    var rotuloOriginal = ouvirBtn.textContent;
    function encerrarLeitura() {
      falando = false;
      ouvirBtn.setAttribute("aria-pressed", "false");
      ouvirBtn.textContent = rotuloOriginal;
    }
    ouvirBtn.addEventListener("click", function () {
      if (falando) {
        window.speechSynthesis.cancel();
        encerrarLeitura();
        return;
      }
      var corpo = document.querySelector(".article-body");
      if (!corpo) return;
      var titulo = document.querySelector(".article-hero h1");
      var texto = (titulo ? titulo.innerText + ". " : "") + corpo.innerText;
      var partes = texto.match(/[^.!?…]+[.!?…]+/g) || [texto];
      window.speechSynthesis.cancel();
      var falas = [];
      partes.forEach(function (frase) {
        var f = frase.trim();
        if (!f) return;
        var u = new SpeechSynthesisUtterance(f);
        u.lang = "pt-BR";
        u.rate = 1;
        falas.push(u);
      });
      if (!falas.length) return;
      falas[falas.length - 1].onend = encerrarLeitura;
      falas.forEach(function (u) { window.speechSynthesis.speak(u); });
      falando = true;
      ouvirBtn.setAttribute("aria-pressed", "true");
      ouvirBtn.textContent = "⏹️ Parar a leitura";
    });
    window.addEventListener("beforeunload", function () {
      window.speechSynthesis.cancel();
    });
  }
}
