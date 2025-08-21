let valor = document.querySelector("#entradadevalor")
let recebe = document.querySelector("#recebe")
let botao= document.querySelector("#botao")



botao.addEventListener("click", _=> {
    
    let valorFinal= parseFloat(valor.value)

    if (valorFinal >= 300){
       return recebe.innerHTML = `o valor final com desconto é : ${valorFinal=(valorFinal*0.9)}`
       
    }
    else if(valorFinal>=600){
        return recebe.innerHTML =`o valor do seu produto com desconto é:${ valorFinal=(valorFinal*0.8)}`
    }
    else if(valorFinal>=1000){
        return recebe.innerHTML =  ` o valor final do produto é: ${valorFinal=(valorFinal*0.7)}`
    }
})


