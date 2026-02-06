const form = document.querySelector("#formMensagem");
const input = document.querySelector("#mensagem");
const erro = document.querySelector("#erro");
const lista = document.querySelector("#lista");

// "Banco de dados"
let mensagens = [];

function validarTexto(texto) {
    const txt = texto.trim();
    if (txt === "") {
        return "Digite algo antes de enviar.";
    }
    if (txt.length < 3) {
        return "Mínimo de 3 caracteres.";
    }
    return "";
}

function render() {
    lista.innerHTML = "";
    for (const msg of mensagens) {
        const li = document.createElement("li");
        li.textContent = msg;
        lista.append(li);
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const textoDigitado = input.value;
    const mensagemErro = validarTexto(textoDigitado);
    if (mensagemErro) {
        erro.textContent = mensagemErro;
        return;
    }

    erro.textContent = "";
    mensagens.push(textoDigitado);

    render();

    input.value = "";
    input.focus();
});

function falar() {
    alert("Parabéns! Você ganhou um prêmio, olhe o console");
    console.log("Não fez mais que a sua obrigação!");
}

function abrirSite() {
    window.open("https://www.google.com", "_blank");
}

const botao = document.getElementById("btnFala");
if (botao) botao.addEventListener("click", falar);

const botao2 = document.getElementById("btnFala2");
if (botao2) botao2.addEventListener("click", abrirSite);
