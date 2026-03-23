let numere = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let numereInversate = []; // Creăm o listă goală pentru rezultat

for (let i = numere.length - 1; i >= 0; i--) {
  numereInversate.push(numere[i]);
}

console.log('Lista originală:', numere);
console.log('Lista inversată:', numereInversate);