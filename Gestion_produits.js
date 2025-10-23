const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
  { nom: "Fromage", prix: 15, expireLe: "2025-10-30" },
];
const aujourdHui = new Date();
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((somme, produit) => somme + produit.prix, 0);
console.log(" Produits valides :");
valides.forEach(p => {
  console.log(`- ${p.nom} (${p.prix} DH) – expire le ${p.expireLe}`);
});
console.log(`\n Total : ${total} DH`);
