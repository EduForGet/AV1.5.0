class Vector {

constructor(dim, elements, orientation = "row") { // adicionei um parâmetro pra facilitar a diferenciação de vetores linhas e vetores colunas
    if (!Number.isInteger(dim) || dim <= 0) {
      console.log(`A dimensão deve ser um número inteiro positivo!`)
      return;
    }
    this.orientation = orientation
    this.dim = dim

    if (elements.length !== dim) {
      console.log(`Número de elementos inválido! Esse vetor precisa de ${dim} elementos.`);
      return;
    }
    this.elements = elements
}

get(i){
    if (!this.elements) {
    console.log(`Esse vetor está inválido, não é possível acessar o valor.`)
    return;
  }
   if (!Number.isInteger(i) || i < 0 || i >= this.dim)  {
    console.log(`Índice incompatível com o vetor, não é possível acessar o valor.`)
    return;
  }
   if (this.orientation === "row") { // o modo de visualização é diferente caso seja um vetor linha ou um vetor coluna, isso vai ser importante na hora de criar a função de transposição
    return this.elements[i];
   }
   else {
    return this.elements[i][0];
   }

}

set(i,value){
    if (!this.elements) {
    console.log(`Esse vetor está inválido, não é possível atribuir valores.`)
    return;
    }
    if (!Number.isInteger(i) || i < 0 || i >= this.dim) {
    console.log(`Índice incompatível com o vetor, não é possível atribuir valores.`)
    return;
  }
    if (this.orientation === "row") {
        this.elements[i] = value
    }
    else {
        this.elements[i][0] = value
    }
    console.log(`Valor no índice [${i}] atribuído como ${value}.`)
}


print() {
  if (!this.elements) {
    console.log(`Esse vetor está inválido, não é possível visualizar.`)
    return;
  }

  if (this.orientation === "row") {
    console.table([this.elements])
  } 
  else {
    console.table(this.elements)
  }
}


}

module.exports = Vector