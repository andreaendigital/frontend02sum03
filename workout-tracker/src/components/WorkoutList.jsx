import { useState, useEffect } from "react";
import WorkoutCard from "./WorkoutCard.jsx";
import { fetchWorkouts } from "../services/restApi.js";

function WorkoutList({ onSelectWorkout }) {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("todos");

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchWorkouts()
      .then((data) => {
        setWorkouts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const categories = ["todos", ...new Set(workouts.map((w) => w.category))];

  const filtered =
    filter === "todos" ? workouts : workouts.filter((w) => w.category === filter);

  if (loading) {
    return (
      <div className="loading-container" data-testid="loading">
        <div className="spinner" aria-label="Cargando"></div>
        <p>Cargando entrenamientos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container" data-testid="error-message">
        <span className="error-icon">❌</span>
        <p>Error al cargar: {error}</p>
        <button className="retry-btn" onClick={() => window.location.reload()}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <section className="workout-list-section" data-testid="workout-list">
      <div className="list-header">
        <h2 className="list-title">Entrenamientos Disponibles</h2>
        <p className="list-subtitle">
          Selecciona un entrenamiento para ver sus detalles completos
        </p>
      </div>

      <div className="filter-bar" data-testid="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
            data-testid={`filter-${cat}`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="no-results" data-testid="no-results">
          No hay entrenamientos para esta categoría.
        </p>
      ) : (
        <div className="workouts-grid" data-testid="workouts-grid">
          {filtered.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onSelect={onSelectWorkout}
            />
          ))}
        </div>
      )}

      <p className="results-count" data-testid="results-count">
        Mostrando {filtered.length} de {workouts.length} entrenamientos
      </p>
    </section>
  );
}

export default WorkoutList;
