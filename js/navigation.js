document.addEventListener("DOMContentLoaded", () => {
  const capa = document.getElementById("capa");
  const secaoTraje = document.getElementById("dresscode");
  const secaoPresentes = document.getElementById("presentes");

  const botaoTraje = document.querySelector('[data-secao="dresscode"]');
  const botaoPresentes = document.querySelector('[data-secao="presentes"]');

  const botaoVoltarTraje = document.getElementById("btn-voltar-convite");
  const botaoVoltarPresentes = document.getElementById("btn-voltar-presentes");

  function mostrarSecao(secaoAtiva) {
    const secoes = [capa, secaoTraje, secaoPresentes];

    secoes.forEach((secao) => {
      if (!secao) return;

      const ativa = secao === secaoAtiva;

      secao.hidden = !ativa;
      secao.setAttribute("aria-hidden", String(!ativa));
    });

    secaoAtiva.scrollIntoView({
      behavior: "instant",
      block: "start",
    });
  }

  if (botaoTraje && secaoTraje) {
    botaoTraje.addEventListener("click", () => {
      mostrarSecao(secaoTraje);
    });
  }

  if (botaoVoltarTraje && capa) {
    botaoVoltarTraje.addEventListener("click", () => {
      mostrarSecao(capa);
    });
  }

  if (botaoPresentes && secaoPresentes) {
    botaoPresentes.addEventListener("click", () => {
      mostrarSecao(secaoPresentes);
    });
  }

  if (botaoVoltarPresentes && capa) {
    botaoVoltarPresentes.addEventListener("click", () => {
      mostrarSecao(capa);
    });
  }
});
