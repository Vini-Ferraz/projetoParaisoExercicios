const item = {
  nome: "Bolo de chocolate",
  quantidade: 3,
  pesoBruto: 1250,
  tara: 50
};

let {nome, quantidade, pesoBruto, tara} = item;

//Bolo de chocolate | Qtd: 3 | Peso líquido: 1200g

console.log(`${nome} | Qtd: ${quantidade} | Peso líquido: ${pesoBruto - tara}g`)