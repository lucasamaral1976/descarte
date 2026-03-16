const formColeta = document.getElementById("form-coleta");
const formDenuncia = document.getElementById("form-denuncia");
const campoBusca = document.getElementById("campo-busca");
const cards = document.querySelectorAll(".point-card");

if (formColeta) {
  formColeta.addEventListener("submit", function (event) {
    event.preventDefault();
    window.location.href = "confirmacao.html";
  });
}

if (formDenuncia) {
  formDenuncia.addEventListener("submit", function (event) {
    event.preventDefault();
    window.location.href = "confirmacao.html";
  });
}

if (campoBusca && cards.length > 0) {
  campoBusca.addEventListener("input", function () {
    const valor = campoBusca.value.toLowerCase().trim();

    cards.forEach(function (card) {
      const nome = card.dataset.nome.toLowerCase();
      const material = card.dataset.material.toLowerCase();

      if (nome.includes(valor) || material.includes(valor) || valor === "") {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}