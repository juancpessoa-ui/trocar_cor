'use strict'

const botaotrocarCor = document.getElementById("trocar-cor")

    function trocarCor(){
    // entrada do elemento (let variavel não global)
    let cor = document.getElementById('cor').value 
    
    //condicional
    if(cor == "verde"){
        cor = "green"
    }else if(cor == 'amarelo'){
        cor = 'yellow'
    }else if ( cor == preto){
        cor = 'preto'
    }else if(cor == 'vermelho'){
        cor = 'red'
    }

    // Saida do elemento
    document.documentElement.style.setProperty('--cor-bg', cor)
}

botaotrocarCor.addEventListener('click' , trocarCor)