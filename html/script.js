document.addEventListener("DOMContentLoaded", function () {

    let questoes = document.querySelectorAll(".questao");
    let botao = document.getElementById("btnAvancar");

    let questaoAtual = 0;
    let respostas = {};

    // Esconde todas exceto a primeira
    function mostrarQuestao(index) {
        questoes.forEach((q, i) => {
            q.style.display = (i === index) ? "block" : "none";
        });
    }

    mostrarQuestao(0);

    botao.addEventListener("click", function () {

        let inputs = questoes[questaoAtual].querySelectorAll("input[type='radio']");
        let respostaSelecionada = null;

        inputs.forEach(input => {
            if (input.checked) {
                respostaSelecionada = input.value;
            }
        });

        if (!respostaSelecionada) {
            alert("Selecione uma alternativa antes de avançar.");
            return;
        }

        respostas["q" + (questaoAtual + 1)] = respostaSelecionada;

        if (questaoAtual < questoes.length - 1) {
            questaoAtual++;
            mostrarQuestao(questaoAtual);
        } else {
            console.log("Respostas finais:", respostas);
            alert("Quiz finalizado!");
        }

    });

});
let respostas = JSON.parse(localStorage.getItem("respostas")) || {};

    // Quando clicar em qualquer alternativa
    let radios = document.querySelectorAll("input[type='radio']");
    radios.forEach(radio => {
        radio.addEventListener("change", function () {
            let nomeQuestao = this.name;
            respostas[nomeQuestao] = this.value;
            localStorage.setItem("respostas", JSON.stringify(respostas));
        });
    });

    // =============================
    // 2️⃣ ATUALIZAR RESUMO NA FINALIZAÇÃO
    // =============================

    let totalQuestoes = 10;
    let respondidas = Object.keys(respostas).length;
    let naoRespondidas = totalQuestoes - respondidas;

    let statNumbers = document.querySelectorAll(".stat-number");
    if (statNumbers.length >= 2) {
        statNumbers[0].textContent = respondidas;
        statNumbers[1].textContent = naoRespondidas;
    }

    // Atualiza grid visual
    let summaryItems = document.querySelectorAll(".summary-item");
    summaryItems.forEach((item, index) => {
        let numero = index + 1;
        let chave = "q" + numero;

        if (respostas[chave]) {
            item.classList.add("answered");
            item.querySelector(".summary-status").textContent = "Respondida ✓";
        } else {
            item.classList.remove("answered");
            item.querySelector(".summary-status").textContent = "Não respondida";
        }
    });

    // =============================
    // 3️⃣ CRONÔMETRO REAL
    // =============================

    let tempoTotal = 45 * 60; // 45 minutos em segundos

    let tempoSalvo = localStorage.getItem("tempoRestante");
    let tempoRestante = tempoSalvo ? parseInt(tempoSalvo) : tempoTotal;

    let timerElemento = document.querySelector(".timer-text strong");

    function atualizarTimer() {
        let minutos = Math.floor(tempoRestante / 60);
        let segundos = tempoRestante % 60;

        segundos = segundos < 10 ? "0" + segundos : segundos;

        if (timerElemento) {
            timerElemento.textContent = minutos + ":" + segundos;
        }

        if (tempoRestante > 0) {
            tempoRestante--;
            localStorage.setItem("tempoRestante", tempoRestante);
        }
    }

    setInterval(atualizarTimer, 1000);

