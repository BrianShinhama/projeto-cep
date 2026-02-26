// ============================================================
//  AVALIAÇÃO ONLINE — script.js
//  Responsabilidades:
//    1. Salvar respostas no localStorage ao selecionar opção
//    2. Restaurar resposta já salva ao carregar a página
//    3. Marcar questões respondidas no painel de navegação
//    4. Cronômetro regressivo persistente
//    5. Atualizar resumo e stats na página finalizar.html
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    // ── 1. SALVAR E RESTAURAR RESPOSTAS ──────────────────────

    const respostas = JSON.parse(localStorage.getItem("respostas") || "{}");

    const radios = document.querySelectorAll("input[type='radio']");

    // Restaura a resposta salva para a questão desta página
    radios.forEach(radio => {
        const chave = radio.name; // ex: "q3"
        if (respostas[chave] && respostas[chave] === radio.value) {
            radio.checked = true;
        }
    });

    // Salva quando o usuário seleciona uma opção
    radios.forEach(radio => {
        radio.addEventListener("change", function () {
            respostas[this.name] = this.value;
            localStorage.setItem("respostas", JSON.stringify(respostas));
            atualizarPainelNavegacao();
        });
    });


    // ── 2. PAINEL DE NAVEGAÇÃO — marcar respondidas ───────────

    function atualizarPainelNavegacao() {
        const respostasAtuais = JSON.parse(localStorage.getItem("respostas") || "{}");
        const botoesQuestao = document.querySelectorAll(".question-number");

        botoesQuestao.forEach(btn => {
            // extrai o número do texto do botão (1..10)
            const num = parseInt(btn.textContent.trim(), 10);
            const chave = "q" + num;

            if (!btn.classList.contains("current")) {
                if (respostasAtuais[chave]) {
                    btn.classList.add("answered");
                } else {
                    btn.classList.remove("answered");
                }
            }
        });
    }

    atualizarPainelNavegacao();


    // ── 3. PÁGINA FINALIZAR — stats e resumo ─────────────────

    const statNumbers = document.querySelectorAll(".stat-number");
    if (statNumbers.length >= 2) {
        const respostasAtuais = JSON.parse(localStorage.getItem("respostas") || "{}");
        const totalQuestoes = 10;
        const respondidas = Object.keys(respostasAtuais).filter(k => respostasAtuais[k]).length;
        const naoRespondidas = totalQuestoes - respondidas;

        statNumbers[0].textContent = respondidas;
        statNumbers[1].textContent = naoRespondidas;
    }

    const summaryItems = document.querySelectorAll(".summary-item");
    if (summaryItems.length > 0) {
        const respostasAtuais = JSON.parse(localStorage.getItem("respostas") || "{}");

        summaryItems.forEach((item, index) => {
            const chave = "q" + (index + 1);
            const statusEl = item.querySelector(".summary-status");

            if (respostasAtuais[chave]) {
                item.classList.add("answered");
                if (statusEl) statusEl.textContent = "Respondida ✓";
            } else {
                item.classList.remove("answered");
                if (statusEl) statusEl.textContent = "Não respondida";
            }
        });
    }


    // ── 4. CRONÔMETRO ─────────────────────────────────────────

    const timerElemento = document.querySelector(".timer-text strong");
    if (!timerElemento) return;

    const TEMPO_TOTAL = 45 * 60; // segundos

    // Se não existir tempo salvo, inicia agora
    if (!localStorage.getItem("tempoRestante")) {
        localStorage.setItem("tempoRestante", TEMPO_TOTAL);
    }

    function tick() {
        let tempoRestante = parseInt(localStorage.getItem("tempoRestante") || "0", 10);

        if (tempoRestante <= 0) {
            timerElemento.textContent = "0:00";
            timerElemento.style.color = "#FF4444";
            // Redireciona automaticamente ao acabar o tempo
            if (!window.location.href.includes("finalizar") && !window.location.href.includes("concluido")) {
                window.location.href = "finalizar.html";
            }
            return;
        }

        tempoRestante--;
        localStorage.setItem("tempoRestante", tempoRestante);

        const minutos = Math.floor(tempoRestante / 60);
        const segundos = tempoRestante % 60;
        timerElemento.textContent = minutos + ":" + (segundos < 10 ? "0" : "") + segundos;

        // Fica vermelho nos últimos 5 minutos
        if (tempoRestante <= 300) {
            timerElemento.closest(".timer").style.background = "rgba(255,68,68,.2)";
            timerElemento.closest(".timer").style.borderColor = "rgba(255,68,68,.4)";
        }
    }

    tick(); // executa imediatamente para não mostrar valor desatualizado
    setInterval(tick, 1000);

});