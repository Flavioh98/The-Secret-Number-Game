//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do Número Secreto';
let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


let paragrafo = document.querySelector('p');
paragrafo.innerHTML = 'Escolha um número entre 1 e 10';

function exibirTextoNaTela(tag,texto) {
    let campo = document.querySelector(tag);
campo.innerHTML = texto
 if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }

//responsiveVoice.speak(texto, 'Brazilian Portuguese Female', 
    //{rate:1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1','Jogo do Número Secreto');
    exibirTextoNaTela('p','Escolha um número entre 1 e 10');
}

exibirMensagemInicial();

function verificarChute() {
    //console.log('The Button has clicked!');
    let chute = document.querySelector('input').value;
    //console.log(chute == numeroSecreto);
    if(chute == numeroSecreto) {
        exibirTextoNaTela('h1','Congratulations!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `You discovered the secret number with ${tentativas} ${palavraTentativa}attemps`;
        exibirTextoNaTela('p',mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(chute > numeroSecreto) {
        exibirTextoNaTela ('p','The Number is less than');
    } else {
        exibirTextoNaTela ('p','The Number is more than');
        }
    }
    
}
    function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if(quantidadeDeElementosNaLista == 3) {

        listaDeNumerosSorteados = [];
    }


    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
    
}
    //tentativas = tentativas + 1 ;
        tentativas ++
        function limparCampo() {
            chute = document.querySelector('input');
            chute.value = '';
        }
        
    function reiniciarJogo() {
            numeroSecreto = gerarNumeroAleatorio();
            limparCampo();
            tentativas = 1;
            exibirMensagemInicial();
            document.getElementById('reiniciar').setAttribute('disabled',true);
        }



