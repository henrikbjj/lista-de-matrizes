let cinema = [];

for (let i = 0; i < 5; i++) {
  cinema.push([]);

  for (let j = 0; j < 5; j++) {
    cinema[i].push("Livre");
  }
}

let linha = 2;
let coluna = 3;

if (cinema[linha][coluna] == "Livre") {
  cinema[linha][coluna] = "Ocupada";
  console.log("Poltrona reservada!");
} else {
  console.log("Poltrona já está ocupada!");
}

console.log(cinema);