document.addEventListener("DOMContentLoaded", () => {

    const textos = [
        {
            normal: `Uma carta de natal
            para Lara`,
            uv: `\n\n\nENTÃO É NATALLL(OU QUASE)`
        },
        {
            normal: `Bom sei que não gosta muito de natal, mas de qualquer forma espero que eu consiga trazer um pouco de felicidade atraves dessa carta
            
                     eu poderia reescrever tudo que ja disse na sua carta de aniversario, mas dai eu seria muito repetitivo e dai vai que você enjoa de mim, né ?
                     
                     mas quem seria eu seria eu se não escrevesse um textinho bonitinHo no final das contas, afinal de contas quem chora toda vez volta pra londrina é essa pessoinha aqui né`,
            uv: `R`
        },
        {
            normal: `então eu acho que tenho que pensar do começo né
             como toda a vez que te vejo sinto que é como se fosse a primeira, sinto meu coração batendo tão Forte igual a ansiedade que foi no dia que entrei no carro do pai do ed pra te ver, quanto te encontrei no brooklin e até mesmo no dia seguinte no santa cruz ambos os dias me senti te vendo como a prieira vez
            
            saiba que eu adoraria te dar o tamagotchi que você me falou que queria de natal, porém eu descoBri que não era 50 reais e sim dolares, então eu tive que deixar isso de lado`,
            uv: `G`
        },
        {
            normal: `queRia te dar um presente que falei que sabia que iria gostar mas ele não chegou a tempo, porem espero que goste desse outro ainda assim, espero que se sinta especial como você sempre me faz sentir
            
            você sabe que eu penso demais então pode parecer meio bobo da minha parte, mas tudo que situa a gente estar junto me deixa tão alegre, desde reels de Casal que a gente se manda, ou dos 8oa noite que se da tanto nas calls que so estamos nós dois,
             ou no whatszapp que a gente se manda quando tem mais pessoas na call e claro das fotos que a gente se manda eu sei que é bobo, mas me sinto muito mais proximo de você com elas`,
            uv:`0                                
            
            
            
            
            
                                                 0
            
            Esses 2 não são letras`
        },
        {
            normal:`eu sei que o ano nem acabou, mas saiba que passar ele ao seu lado fez com que se tornasse um dos melhores da minha vida, mas tenho que dizer que apartir do Meio do ano que começei a te ver ele so melhorou e principalmente nesse final de ano que a gente começou a se ver com mais frequencia, queria muito tentar de ver com mais fre9uencia no ano que vem, igual foi nesse final de ano
            
            bom eu sei que to enrolando demais então espero que se diVirta com tudo`,
            uv:`
            
            
            A`
        },
        {
            normal: `(tem um cofre abaixo desta carta)
            
            (use a seguinte página para anotações)`,
            uv: `BLEEEHH
            
            
            
            
            TI AMU`
        }
    ];

    const puzzleConfig = {
        senhas: ["BHFBRCMV", "B8HFB-RC9MV", "B8HFB-RC9MV-RG00A"],

        primeiraDica: `Tudo tem um começo, umsa letras maiusculas diferentes, né ?`,

        dicasAposAcerto: [
            `1. Numeros espalhados... porem tem que estarem corretos LNLLL-LLNLL, mantenha esse padrão.`,
            `2. Nada mais está escrito à vista... mas a tinta reage à luz, adicione - e o restante do codigo.`,
            `3. Agora você já tem tudo, que tal ativar seu jogo na steam ?`
        ],

        pistaLuzNegra: `Pagina esquisita fica mudando o tempo todo`
    };

    let indice = 0;
    const totalPaginas = textos.length + 1;
    let uvLigado = false;
    let senhasAcertadas = 0;

    const area = document.getElementById("area");
    const indicadorEl = document.getElementById("indicador");

    const textoEl = document.getElementById("texto");
    const textoUvEl = document.getElementById("texto-uv");

    const anotacaoNormal = document.getElementById("anotacao-normal");
    const anotacaoUv = document.getElementById("anotacao-uv");
    const dicaInicial = document.getElementById("dica-inicial");
    const dicaInicialUv = document.getElementById("dica-inicial-uv");

    const formSenha = document.getElementById("form-senha");
    const inputSenha = document.getElementById("input-senha");

    const dicasAcumuladasNormal = document.getElementById("dicas-acumuladas-normal");
    const dicasAcumuladasUv = document.getElementById("dicas-acumuladas-uv");

    function uvEstaDesbloqueado() {
        return senhasAcertadas >= 2;
    }

    function atualizarAnotacao() {
        dicaInicial.innerText = puzzleConfig.primeiraDica;
        dicaInicialUv.innerText = puzzleConfig.primeiraDica;
        dicaInicialUv.classList.add("dica-normal-fantasma");

        let htmlNormal = "";
        let htmlUv = "";

        for (let i = 0; i < senhasAcertadas; i++) {
            const textoDica = puzzleConfig.dicasAposAcerto[i];
            htmlNormal += `<p class="dica-item">${textoDica}</p>`;
            htmlUv += `<p class="dica-item dica-normal-fantasma">${textoDica}</p>`;
        }

        if (uvEstaDesbloqueado()) {
            htmlUv += `<p class="dica-item pista-uv">${puzzleConfig.pistaLuzNegra}</p>`;
        }

        dicasAcumuladasNormal.innerHTML = htmlNormal;
        dicasAcumuladasUv.innerHTML = htmlUv;
    }

    function renderizarPagina() {
        const ehPaginaAnotacao = indice === textos.length;
        indicadorEl.innerText = `${indice + 1} / ${totalPaginas}`;

        if (ehPaginaAnotacao) {
            textoEl.classList.add("escondido");
            textoUvEl.classList.add("escondido");
            anotacaoNormal.classList.remove("escondido");
            anotacaoUv.classList.remove("escondido");
            atualizarAnotacao();
        } else {
            anotacaoNormal.classList.add("escondido");
            anotacaoUv.classList.add("escondido");
            textoEl.classList.remove("escondido");
            textoUvEl.classList.remove("escondido");

            textoEl.style.opacity = 0;
            textoUvEl.style.opacity = 0;

            setTimeout(() => {
                textoEl.innerHTML = textos[indice].normal.replace(/\n/g, "<br>");
                textoUvEl.innerHTML = textos[indice].uv.replace(/\n/g, "<br>");
                textoEl.style.opacity = 1;
                textoUvEl.style.opacity = 1;
            }, 150);
        }
    }

    function avancar() {
        if (indice < totalPaginas - 1) {
            indice++;
            renderizarPagina();
        }
    }

    function voltar() {
        if (indice > 0) {
            indice--;
            renderizarPagina();
        }
    }

    // Verifica a senha silenciosamente: se errar, não mostra mensagem nenhuma
    formSenha.addEventListener("submit", (e) => {
        e.preventDefault();
        const tentativa = inputSenha.value.trim().toUpperCase();

        if (!tentativa) return;

        if (senhasAcertadas >= puzzleConfig.senhas.length) {
            inputSenha.focus();
            return;
        }

        const senhaEsperada = puzzleConfig.senhas[senhasAcertadas];

        if (tentativa === senhaEsperada) {
            senhasAcertadas++;
            atualizarAnotacao();
        }

        inputSenha.focus();
    });

    formSenha.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    function moverLanterna(e) {
        area.style.setProperty("--x", `${e.clientX}px`);
        area.style.setProperty("--y", `${e.clientY}px`);
    }

    document.addEventListener("mousemove", moverLanterna);

    document.addEventListener("mousedown", (e) => {
        if (e.button === 2 && uvEstaDesbloqueado()) {
            uvLigado = true;
            moverLanterna(e);
            area.classList.add("uv-ativo");
        }
    });

    document.addEventListener("mouseup", (e) => {
        if (e.button === 2) {
            uvLigado = false;
            area.classList.remove("uv-ativo");
        }
    });

    document.addEventListener("contextmenu", (e) => {
        e.preventDefault();
    });

    area.addEventListener("click", (e) => {
        if (uvLigado) return;
        if (e.clientX < window.innerWidth / 2) {
            voltar();
        } else {
            avancar();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (document.activeElement === inputSenha) return;

        if (e.key === "ArrowRight" || e.key === " ") {
            avancar();
        } else if (e.key === "ArrowLeft") {
            voltar();
        }
    });

    renderizarPagina();
});