let cuvant = 'capac';
let rezultat = '';

for (let i = cuvant.length - 1; i >= 0; i--) {
  rezultat += cuvant[i];
}

if (cuvant === rezultat) {
  console.log("DA, '" + cuvant + "' este palindrom!");
} else {
  console.log("NU, '" + cuvant + "' nu este palindrom.");
}
