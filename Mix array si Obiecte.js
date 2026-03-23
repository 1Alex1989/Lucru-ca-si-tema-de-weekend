const utilizator = {
  nume: 'Andrei',
  hobbyuri: ['fotbal', 'gaming', 'citit'],
};

const {
  nume,
  hobbyuri: [, hobbyPrincipal],
} = utilizator;

console.log('Utilizator: ' + nume);
console.log('Hobby extras (al doilea): ' + hobbyPrincipal);



// pentru toate hoby-urile

const utilizator = {
  nume: "Andrei",
  hobbyuri: ["fotbal", "gaming", "citit"]
};

const { nume, hobbyuri: [primul, ...altele] } = utilizator;

console.log("Primul hobby: " + primul); // fotbal
console.log("Alte hobby-uri: " + altele); // gaming, citit