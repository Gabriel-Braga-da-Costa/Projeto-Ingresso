 function comprar(){
    let ingresso = document.getElementById("tipo-ingresso");
    let qtd = parseInt(document.getElementById("qtd").value);

    if(isNaN(qtd) || qtd <= 0){
        alert("Insira uma quantidade válida.");
        return;
    }
    
    if(ingresso.value == "pista"){
        comprarPista(qtd);
    } else if(ingresso.value == "superior"){
        comprarSuperior(qtd);
    } else if(ingresso.value == "inferior"){
        comprarInferior(qtd);
    }
 }

 function comprarPista(qtd){
        let qtdPista = parseInt(document.getElementById("qtd-pista").textContent);
        if(qtd > qtdPista){
            alert("Quantidade indisponível.");
        } else{
            alert("Compra realizada com sucesso!");
            qtdPista = qtdPista - qtd;
            document.getElementById("qtd-pista").textContent = qtdPista
        }
 }
 
 function comprarSuperior(qtd){
    let qtdSuperior = parseInt(document.getElementById("qtd-superior").textContent);
    if (qtd > qtdSuperior){
        alert("Quantidade indisponível.");
    } else {
        alert("Compra realizada com sucesso!");
        qtdSuperior = qtdSuperior - qtd;
        document.getElementById("qtd-superior").textContent = qtdSuperior;
    }
 }

 function comprarInferior(qtd){
    let qtdInferior = parseInt(document.getElementById("qtd-inferior").textContent);
    if(qtd > qtdInferior){
        alert("Quantidade indisponível.");
    } else {
        alert("Compra realizada com sucesso!");
        qtdInferior = qtdInferior - qtd;
        document.getElementById("qtd-inferior").textContent = qtdInferior;
    }
 }
