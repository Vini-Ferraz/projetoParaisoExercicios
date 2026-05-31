function validarLinha(linha) {
    let [nome, quantidade, pesoBruto, tara] = linha;
    let taraTotal = tara * quantidade;
    let pesoLiquido = pesoBruto - taraTotal;

    if(typeof(nome) !== "string" || nome.length === 0 || quantidade <= 0 || typeof(pesoBruto) !== "number" || tara >= pesoBruto){
        return({
            ok: false,
            erro: `${typeof(nome) !== "string" ? "O nome do produto deve ser um texto válido." 
                : nome.trim().length === 0 ? "O nome do produto não pode estar vazio." 
                : quantidade <= 0 ? "A quantidade deve ser maior que zero." 
                : typeof(pesoBruto) !== "number" ? "O peso bruto deve ser um número válido." 
                : tara >= pesoBruto ? "A tara não pode ser maior ou igual que ao peso bruto." 
                : "Erro desconhecido."}`
        })
    } else return({
        ok: true,
        produto: nome,
        pesoLiquido: pesoLiquido
    })
}

// Casos válidos
console.log(
  validarLinha(["Torta de limão", 5, 980, 30])
);

console.log(
  validarLinha(["Bolo de chocolate", 2, 1500, 50])
);

console.log(
  validarLinha(["Bolo de cenoura", 1, 800, 20])
);


// Casos inválidos

// Nome vazio
console.log(
  validarLinha(["", 5, 980, 30])
);

// Quantidade zerada
console.log(
  validarLinha(["Torta de limão", 0, 980, 30])
);

// Quantidade negativa
console.log(
  validarLinha(["Torta de limão", -2, 980, 30])
);

// Peso não é número
console.log(
  validarLinha(["Torta de limão", 5, "980", 30])
);

// Tara igual ao peso bruto
console.log(
  validarLinha(["Torta de limão", 5, 980, 980])
);

// Tara maior que o peso bruto
console.log(
  validarLinha(["Torta de limão", 5, 980, 1200])
);

// Linha incompleta
console.log(
  validarLinha(["Torta de limão", 5])
);