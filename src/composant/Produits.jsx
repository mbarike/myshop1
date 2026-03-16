import React from "react";
import '../App.css';

export default function Produits() {
  
  const produits = [
    { id: 1, nom: "Parfum", categorie: 1, prix: 1000, image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg" },
    { id: 2, nom: "Lait de corps",  categorie: 2,prix: 2500, image:"https://images.pexels.com/photos/3736397/pexels-photo-3736397.jpeg"   },
    { id: 3, nom: "Gel de douce", categorie: 3, prix: 4000, image: "https://images.pexels.com/photos/6621141/pexels-photo-6621141.jpeg" },
    { id: 4, nom: "Huil de corp", categorie: 4,  prix: 7500, image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg"  },
    { id: 5, nom: "Savon Anti Tache", categorie: 5, prix: 200, image: "https://images.pexels.com/photos/6621463/pexels-photo-6621463.jpeg"   },
    { id: 6, nom: "Dentifrice", categorie: 6, prix: 900, image: "https://images.pexels.com/photos/298611/pexels-photo-298611.jpeg"   },
];

return (
    <div className="produits">
    {produits.map((produit) => (
        <div key={produit.id} className="carte-produit">
        <img src={produit.image} alt={produit.nom} />
        <h3>{produit.nom}</h3>
        <p>{produit.prix} FCFA</p>
        </div>
    ))}
    </div>
);
}