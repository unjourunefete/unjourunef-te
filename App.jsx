import { useState } from "react";

export default function App() {
  const [items] = useState([
    { id: 1, name: "Château Gonflable Pirate", price: 120 },
    { id: 2, name: "Château Gonflable Licorne", price: 100 },
    { id: 3, name: "Machine à Popcorn", price: 50 },
  ]);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>🎪 Un Jour Une Fête</h1>
      <p>Location de matériel événementiel</p>

      <h2>📦 Matériel</h2>

      {items.map((item) => (
        <div key={item.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <h3>{item.name}</h3>
          <p>{item.price}€ / jour</p>
        </div>
      ))}
    </div>
  );
}
