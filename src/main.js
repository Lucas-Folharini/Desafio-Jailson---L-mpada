let lampada_esquerda = document.getElementById("painel-central__lampada-esquerda");
let lampada_central = document.getElementById("painel-central__lampada-central");
let lampada_direita = document.getElementById("painel-central__lampada-direita");

let buttonAcender = document.getElementById("buttonAcender");
let buttonApagar = document.getElementById("buttonApagar");

let estadoLampadas = [false, false, false]

function atualizarLampadas(){

    if (estadoLampadas[0] === true) {
        lampada_esquerda.src = "../lampadaAcesa.png";
    } else {
        lampada_esquerda.src = "../lampadaApagada.png";
    }

    if (estadoLampadas[1] === true) {
        lampada_central.src = "../lampadaAcesa.png";
    } else {
        lampada_central.src = "../lampadaApagada.png";
    }

    if (estadoLampadas[2] === true) {
        lampada_direita.src = "../lampadaAcesa.png";
    } else {
        lampada_direita.src = "../lampadaApagada.png";
    }
}

function clickLampada(i) {
    estadoLampadas[i] = !estadoLampadas[i];
    atualizarLampadas();                                
}

function apagarLampadas() {
    estadoLampadas = [false, false, false]; 
    atualizarLampadas();                    
}

function acenderLampadas() {
    estadoLampadas = [true, true, true];   
    atualizarLampadas();                    
}


buttonAcender.addEventListener("click", acenderLampadas);
buttonApagar.addEventListener("click", apagarLampadas);

lampada_esquerda.addEventListener("click", () =>  clickLampada(0));
lampada_central.addEventListener("click", () => clickLampada(1));
lampada_direita.addEventListener("click", () => clickLampada(2));