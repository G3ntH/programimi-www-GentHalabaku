import React, { useState } from "react";
import { items } from "./data.js";
import { matches, calculate } from "./logic.js";

function Card({ item }) {
  return <article className="card">
    <h2>{item.title ?? item.titulli}</h2>
    <p>Vende fillestare: {item.vende} vende</p>
    <p>Pas rezervimit per dy persona: {calculate(item)} vende</p>
  </article>
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const shown = items.filter((item) => matches(item, searchTerm));
  return <main>
    <h1>Punëtoritë me vende të lira</h1>
    <label>Kërko <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></label>
    <p>Rezultate: {shown.length}</p>
    {shown.length === 0 && <p>Nuk ka rezultate</p>}
    <div className="grid">
      { shown.map((item) => <Card key={item.id} item={item} />) }
    </div>
  </main>;
}
