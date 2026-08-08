class heroi{
  constructor(nome,idade,tipo){
    this.nome = nome
    this.idade = idade
    this.tipo = tipo

    }
  atacar(){
    let ataque
    
    switch(this.tipo){
     case "mago":
     ataque = "magia";
     break

     case  "gurreiro":
     ataque = "espada";
     break

     case "monge":
     ataque = "artes marciais";
     break

     case "ninja":
     ataque = "shuriken"
     break

    } 
    
    console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
  } 

let heroi1 = new heroi ("Olavo",18,"mago")
let heroi2 = new heroi ("Antonio",21,"gurreiro")
let heroi3 = new heroi ("Maria",25,"monge")
let heroi4 = new heroi ("Joao","52","ninja")

heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()