let preturi = [25, 150, 40, 200, 10, 85, 300];
let preturiMari = [];

for (let i = 0; i < preturi.length; i++) {
  // AICI: Scrie un 'if' care să verifice dacă preturi[i] este mai mare de 100
  // Dacă este adevărat, adaugă-l în preturiMari folosind .push()
  if (preturi[i] > 100) {
    preturiMari.push(preturi[i]);
  }
}

console.log('Prețurile de lux sunt:', preturiMari);
