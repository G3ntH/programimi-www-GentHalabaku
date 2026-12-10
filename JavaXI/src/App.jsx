
import React, { useState } from "react";
import { activities } from "./data.js";

// Komponenti FilterBar
function FilterBar({ search, onSearchChange }) {
  return (
    <section className="panel">
      <label htmlFor="search">
        Kërko aktivitetin:
      </label>

      <input
        id="search"
        type="text"
        placeholder="Shkruaj emrin e aktivitetit..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </section>
  );
}

// Komponenti ActivityCard
function ActivityCard({ activity }) {
  return (
    <article className="card">
      <span className="category">{activity.category}</span>

      <h3>{activity.title}</h3>

      <p>
        <strong>Çmimi:</strong>{" "}
        {activity.price === 0
          ? "Falas"
          : `${activity.price} €`}
      </p>

      <p>
        <strong>Vendet e lira:</strong> {activity.places}
      </p>

      <p className={activity.places > 0 ? "success" : "error"}>
        {activity.places > 0
          ? "Ka vende të lira"
          : "Nuk ka vende të lira"}
      </p>
    </article>
  );
}

// Komponenti kryesor App
export default function App() {
  const [search, setSearch] = useState("");

  const filteredActivities = activities.filter((activity) => {
    const searchText = search.toLowerCase();

    return (
      activity.title.toLowerCase().includes(searchText) ||
      activity.category.toLowerCase().includes(searchText)
    );
  });

  return (
    <>
      <header>
        <h1>Katalogu i Aktiviteteve</h1>
        <p>Eksploro aktivitetet dhe gjej atë që të intereson.</p>
      </header>

      <main>
        <FilterBar
          search={search}
          onSearchChange={setSearch}
        />

        <section>
          <h2>Aktivitetet</h2>

          <p className="muted">
            Numri i rezultateve: {filteredActivities.length}
          </p>

          {filteredActivities.length > 0 ? (
            <div className="grid">
              {filteredActivities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Nuk u gjet asnjë aktivitet!</h3>
              <p>Provo të kërkosh me një emër tjetër.</p>
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Katalogu i Aktiviteteve – Java XI, React</p>
      </footer>
    </>
  );
}
