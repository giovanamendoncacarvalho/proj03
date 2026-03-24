let nome = prompt("Qual o seu nome?");
let idade = Number(prompt("Insira sua idade:"));
let cadastro = prompt("Tem cadastro? (sim ou nao)");
let autorizacaoespecial = prompt("Tem autorização especial? (sim ou nao)");
let acompanhado = prompt("Está acompanhado(a)? (sim ou nao)");

    // se possui cadastro
    if (cadastro === "nao"){
        alert ("Acesso negado: usuário não cadastrado.")
}

    //se for maior de idade E possui cadastro
    if ( idade >= 18 && cadastro === "sim"){
        alert ("Acesso Liberado!");
} 

//if aninhado

    if ( idade < 18 ){
    if (cadastro === "sim" && autorizacaoespecial === "sim" || acompanhado === "sim" ){
        alert ("Acesso liberado pela autorização ou por estar acompanhado!")
} else {
    alert ("Acesso negado por não ter autorização ou não ter acompanhante")
} 
}



















