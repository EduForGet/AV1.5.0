const Matrix = require("./Matrix");
const Vector = require("./Vector");
const LinearAlgebra = require("./LinearAlgebra");



console.log("---- Testando classes Vector e Matrix ----");

const c = new Vector(3, [[2], [5], [8]], "column")
const r = new Vector(3, [7, 8, 9], "row")

c.print()
c.set(2, 777)
console.log(c.get(2))
c.print()
//testes para o vetor coluna

console.log("----------------------------------------------------------------")

r.print()
r.set(2, 777)
console.log(r.get(2))
r.print()
//testes para o vetor linha

console.log("----------------------------------------------------------------")

const m = new Matrix(3, 3, [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]);

m.print()
m.set(1, 1, 200)
console.log(m.get(1, 1))
m.print()
//testes para a matriz

console.log("----------------------------------------------------------------")
console.log("---- Testando LinearAlgebra ----");

const m1 = new Matrix(2, 2, [
    [1,2],
    [3,4]
    
]);

const m2 = new Matrix(2, 2, [
    [5, 6],
    [7, 8]
]);

const v1 = new Vector(3, [1, 2, 3], "row");
const v2 = new Vector(3, [4, 5, 6], "row");

// Mostrar m1 e sua transposta
console.log("Matriz m1:");
m1.print();
console.log("Transposta de m1:");
LinearAlgebra.transpose(m1)?.print(); // Esse "?."" (optional chaining) serve pra evitar mensagem de erro caso o print tente printar undefined ou null

console.log("----------------------------------------------------------------");

// Soma de m1 + m2
console.log("Matriz m1:");
m1.print();
console.log("Matriz m2:");
m2.print();
console.log("Soma de m1 + m2:");

LinearAlgebra.sum(m1, m2)?.print();

console.log("----------------------------------------------------------------");

// Soma de vetores
console.log("Vetor v1:");
v1.print();
console.log("Vetor v2:");
v2.print();
console.log("Soma de v1 + v2:");
LinearAlgebra.sum(v1, v2)?.print();



console.log("----------------------------------------------------------------");

// Multiplicação escalar (3 * m1)
console.log("Matriz m1:");
m1.print();
console.log("Multiplicação escalar (3 * m1):");
LinearAlgebra.times(3, m1)?.print();

console.log("----------------------------------------------------------------");

// Multiplicação de matrizes (m1 * m2)
console.log("Matriz m1:");
m1.print();
console.log("Matriz m2:");
m2.print();
console.log("Multiplicação de matrizes (m1 * m2):");
LinearAlgebra.times(m1, m2)?.print();

console.log("----------------------------------------------------------------");

// Multiplicação de Vetores 
console.log("Vetor v1:")
v1.print()
console.log("Vetor v2:")
v2.print()
console.log("Multiplicação de vetores:")
LinearAlgebra.times(v1,v2)?.print();

console.log("----------------------------------------------------------------")

// Multiplicação de Matrizes com a função dot
console.log("Matriz m1:");
m1.print();
console.log("Matriz m2:");
m2.print();
console.log("Multiplicação de matrizes (m1 * m2):");
LinearAlgebra.dot(m1, m2)?.print();



console.log("----------------------------------------------------------------");

// Transposta de v1
console.log("Vetor v1:");
v1.print();
console.log("Transposta de v1:");
LinearAlgebra.transpose(v1)?.print();

console.log("----------------------------------------------------------------");

// elimanção gaussiana

const m3 = new Matrix(5, 5, [
    [2, 1, -1, 3, 4],
    [4, 5, -3, 1, 2],
    [-2, 2, 4, -1, 0],
    [1, 3, -2, 2, 1],
    [3, -1, 1, 4, 5]
]);

console.log("Matriz m3:");
m3.print();
console.log("Matriz após a elimnação gaussiana:")
LinearAlgebra.gauss(m3)?.print();




