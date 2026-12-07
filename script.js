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
      var vozes = window.speechSynthesis.getVoices();
      var vozPt = null;
      var i, v;
      // 1ª preferência: voz do Google em português (mais natural)
      for (i = 0; i < vozes.length; i++) {
        v = vozes[i];
        if (v.lang && v.lang.toLowerCase().indexOf("pt") === 0 && v.name.toLowerCase().indexOf("google") >= 0) { vozPt = v; break; }
      }
      // 2ª preferência: voz em português de rede (online, mais natural)
      if (!vozPt) {
        for (i = 0; i < vozes.length; i++) {
          v = vozes[i];
          if (v.lang && v.lang.toLowerCase().indexOf("pt") === 0 && v.localService === false) { vozPt = v; break; }
        }
      }
      // 3ª preferência: qualquer voz em português
      if (!vozPt) {
        for (i = 0; i < vozes.length; i++) {
          v = vozes[i];
          if (v.lang && v.lang.toLowerCase().indexOf("pt") === 0) { vozPt = v; break; }
        }
      }
      var falas = [];
      partes.forEach(function (frase) {
        var f = frase.trim();
        if (!f) return;
        var u = new SpeechSynthesisUtterance(f);
        u.lang = "pt-BR";
        if (vozPt) u.voice = vozPt;
        u.rate = 1;
        falas.push(u);
      });
      if (!falas.length) return;
      falas[falas.length - 1].onend = encerrarLeitura;
      falas.forEach(function (u) { window.speechSynthesis.speak(u); });
      // Chrome/Android às vezes inicia pausado — retomar resolve
      setTimeout(function () { window.speechSynthesis.resume(); }, 100);
      setTimeout(function () { window.speechSynthesis.resume(); }, 600);
      falando = true;
      ouvirBtn.setAttribute("aria-pressed", "true");
      ouvirBtn.textContent = "⏹️ Parar a leitura";
    });
    window.addEventListener("beforeunload", function () {
      window.speechSynthesis.cancel();
    });
  }
}
