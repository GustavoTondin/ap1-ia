// Base de conhecimento
let possiveisRespostas = [
    "Death Note",
    "One Piece",
    "Naruto",
    "Demon Slayer",
    "Attack on Titan",
    "Fullmetal Alchemist",
    "Jujutsu Kaisen",
    "Berserk",
    "Dragon Ball"
];

let arrayPerguntas = [
    
    {
        "id": "index",
        "pergunta": "A história envolve a humanidade lutando contra monstros, demônios ou maldições que devoram/assombram humanos?",
        "sim": {"redireciona": "grupoMonstros"},
        "nao": {"redireciona": "grupoAventura"}
    },

    
    {
        "id": "grupoMonstros",
        "pergunta": "É uma obra do gênero Shonen que se passa no Japão (seja atual ou histórico)?",
        "sim": {"redireciona": "shonenJapao"},
        "nao": {"redireciona": "fantasiaSombria"} 
    },
    
    {
        "id": "shonenJapao",
        "pergunta": "O protagonista engoliu um objeto amaldiçoado (um dedo) para ganhar poderes e salvar seus amigos?",
        "sim": {"resposta": "Jujutsu g"},
        "nao": {"resposta": "Demon Slayer"}
    },
    {
        "id": "fantasiaSombria",
        "pergunta": "A humanidade vive cercada por enormes muralhas para se proteger dessas criaturas?",
        "sim": {"resposta": "Attack on Titan"},
        "nao": {"resposta": "Berserk"}
    },

    {
        "id": "grupoAventura",
        "pergunta": "As batalhas são focadas primariamente em ciência/alquimia ou Assasinatos Misteriosos?",
        "sim": {"redireciona": "intelCiencia"}, 
        "nao": {"redireciona": "shonenPorrada"} 
    },
    
    {
        "id": "intelCiencia",
        "pergunta": "A história é um suspense psicológico que envolve um caderno sobrenatural?",
        "sim": {"resposta": "Death Note"},
        "nao": {"resposta": "Fullmetal Alchemist"}
    },
    {
        "id": "shonenPorrada",
        "pergunta": "A história principal se passa nos mares e foca em tripulações piratas?",
        "sim": {"resposta": "One Piece"},
        "nao": {"redireciona": "ninjasOuAliens"} 
    },
    
    {
        "id": "ninjasOuAliens",
        "pergunta": "O universo da obra é focado no treinamento de jovens em vilas ocultas de ninjas?",
        "sim": {"resposta": "Naruto"},
        "nao": {"resposta": "Dragon Ball"}
    }
];

// Função de leitura de entrada
async function lerEntrada(mensagem) {
    process.stdout.write(mensagem + " ");
    let buffer = "";
    const stdin = process.stdin;
    stdin.resume();
    stdin.setEncoding('utf8');
    
    return new Promise((resolve) => {
        stdin.on('data', function(data) {
            buffer += data;
            stdin.pause();
            resolve(buffer.trim());
        });
    });
}

// Apresentação inicial
console.log("\n========================================================");
console.log("Pense em um mangá desta lista e eu tentarei adivinhar:");
console.log(possiveisRespostas.join(" | "));
console.log("========================================================\n");

// Motor de inferência rodar e infinitamente até encontrar a resposta correta
// Varre toda a nossa lista de perguntas procurando a pergunta certa da vez.
async function iniciarSistema() {
    let descobriuAResposta = false;
    let IndicePergunta = "index";
    
    while (descobriuAResposta == false) {
        for (const pergunta of arrayPerguntas) {
            if (pergunta.id == IndicePergunta) {
                console.log("\n→ Digite 1 para Sim e 2 Para Não");
                let resposta = await lerEntrada(pergunta.pergunta);

                if (resposta == 1 || resposta == "1") {
                    if ('resposta' in pergunta.sim) {
                        console.log("\n>>> Eu já sei! A resposta é: " + pergunta.sim.resposta + " <<<");
                        descobriuAResposta = true;
                    } else {
                        IndicePergunta = pergunta.sim.redireciona;
                    }
                } else {
                    if ('resposta' in pergunta.nao) {
                        console.log("\n>>> Eu já sei! A resposta é: " + pergunta.nao.resposta + " <<<");
                        descobriuAResposta = true;
                    } else {
                        IndicePergunta = pergunta.nao.redireciona;
                    }
                }
            }
        }
    }
    process.exit();
}

iniciarSistema();