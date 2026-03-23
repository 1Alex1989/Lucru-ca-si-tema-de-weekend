const telefon = {
  nume: 'iPhone 15',
  pret: 4000,
};

function calculeazaReducere({ pret }) {
  let reducere = pret * 0.2;
  return pret - reducere;
}

let pretFinal = calculeazaReducere(telefon);

console.log('Prețul original: ' + telefon.pret + ' lei');
console.log('Prețul după reducere (20%): ' + pretFinal + ' lei');
