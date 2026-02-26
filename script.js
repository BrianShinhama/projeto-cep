// ============================================================
//  AVALIAÇÃO ONLINE — script.js
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    // ── 0. EXIBIR NOME E TURMA DO ALUNO NO HEADER ────────────

    const alunoNome  = localStorage.getItem("alunoNome");
    const alunoTurma = localStorage.getItem("alunoTurma");

    if (alunoNome || alunoTurma) {
        const headerContent = document.querySelector(".header-content");
        if (headerContent) {
            const alunoBadge = document.createElement("div");
            alunoBadge.className = "aluno-badge";
            alunoBadge.innerHTML = `
                <span class="aluno-icon">👤</span>
                <div class="aluno-info">
                    <span class="aluno-nome">${alunoNome || "Aluno"}</span>
                    ${alunoTurma ? `<span class="aluno-turma">${alunoTurma}</span>` : ""}
                </div>
            `;
            // Insere entre logo e timer
            const timer = headerContent.querySelector(".timer");
            if (timer) {
                headerContent.insertBefore(alunoBadge, timer);
            } else {
                headerContent.appendChild(alunoBadge);
            }

            // Injeta CSS do badge se ainda não existir
            if (!document.getElementById("aluno-badge-style")) {
                const style = document.createElement("style");
                style.id = "aluno-badge-style";
                style.textContent = `
                    .aluno-badge {
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        background: rgba(255,255,255,.12);
                        border: 1px solid rgba(255,255,255,.22);
                        border-radius: 50px;
                        padding: 6px 14px 6px 10px;
                    }
                    .aluno-icon { font-size: 15px; }
                    .aluno-info {
                        display: flex;
                        flex-direction: column;
                        line-height: 1.2;
                    }
                    .aluno-nome {
                        font-size: 13px;
                        font-weight: 600;
                        color: #fff;
                        white-space: nowrap;
                        max-width: 160px;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    .aluno-turma {
                        font-size: 11px;
                        color: rgba(255,255,255,.65);
                        font-weight: 500;
                    }
                    @media (max-width: 600px) {
                        .aluno-badge { display: none; }
                    }
                `;
                document.head.appendChild(style);
            }
        }
    }

    // ── 1. SALVAR E RESTAURAR RESPOSTAS ──────────────────────

    const respostas = JSON.parse(localStorage.getItem("respostas") || "{}");

    const radios = document.querySelectorAll("input[type='radio']");

    // Restaura a resposta já salva para esta questão
    radios.forEach(radio => {
        const chave = radio.name;
        if (respostas[chave] && respostas[chave] === radio.value) {
            radio.checked = true;
        }
    });

    // Salva ao selecionar
    radios.forEach(radio => {
        radio.addEventListener("change", function () {
            respostas[this.name] = this.value;
            localStorage.setItem("respostas", JSON.stringify(respostas));
            atualizarPainelNavegacao();
        });
    });


    // ── 2. PAINEL DE NAVEGAÇÃO ────────────────────────────────

    function atualizarPainelNavegacao() {
        const respostasAtuais = JSON.parse(localStorage.getItem("respostas") || "{}");
        const botoesQuestao = document.querySelectorAll(".question-number");

        botoesQuestao.forEach(btn => {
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


    // ── 3. PÁGINA FINALIZAR ───────────────────────────────────

    const statNumbers = document.querySelectorAll(".stat-number");
    if (statNumbers.length >= 2) {
        const respostasAtuais = JSON.parse(localStorage.getItem("respostas") || "{}");
        const totalQuestoes = 10;
        const respondidas = Object.keys(respostasAtuais).filter(k => respostasAtuais[k]).length;
        statNumbers[0].textContent = respondidas;
        statNumbers[1].textContent = totalQuestoes - respondidas;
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

    const TEMPO_TOTAL = 45 * 60;

    if (!localStorage.getItem("tempoRestante")) {
        localStorage.setItem("tempoRestante", TEMPO_TOTAL);
    }

    function tick() {
        let tempoRestante = parseInt(localStorage.getItem("tempoRestante") || "0", 10);

        if (tempoRestante <= 0) {
            timerElemento.textContent = "0:00";
            timerElemento.style.color = "#FF4444";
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

        if (tempoRestante <= 300) {
            const timerEl = timerElemento.closest(".timer");
            if (timerEl) {
                timerEl.style.background = "rgba(255,68,68,.2)";
                timerEl.style.borderColor = "rgba(255,68,68,.4)";
            }
        }
    }

    tick();
    setInterval(tick, 1000);

});