import { useState, useEffect } from "react";
import { fetchWorkoutDetail } from "../services/graphqlApi.js";

function WorkoutDetail({ workout, onBack }) {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!workout) return;
    setLoading(true);
    setError(null);
    fetchWorkoutDetail(workout.id)
      .then((data) => {
        setDetail(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [workout]);

  if (loading) {
    return (
      <div className="loading-container" data-testid="detail-loading">
        <div className="spinner" aria-label="Cargando detalles"></div>
        <p>Cargando detalles del entrenamiento...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container" data-testid="detail-error">
        <span className="error-icon">❌</span>
        <p>Error al cargar los detalles: {error}</p>
        <button className="back-btn" onClick={onBack}>
          ← Volver
        </button>
      </div>
    );
  }

  if (!detail) return null;

  return (
    <article className="workout-detail" data-testid="workout-detail">
      <button className="back-btn" onClick={onBack} data-testid="back-btn">
        ← Volver a la lista
      </button>

      <header className="detail-header">
        <div className="detail-title-row">
          <h2 className="detail-title" data-testid="detail-title">
            {detail.title}
          </h2>
          <span className="detail-category" data-testid="detail-category">
            {workout.category}
          </span>
        </div>
        <p className="detail-description" data-testid="detail-description">
          {detail.description}
        </p>
      </header>

      <div className="detail-stats" data-testid="detail-stats">
        <div className="stat-card">
          <span className="stat-icon">🔥</span>
          <span className="stat-value" data-testid="detail-calories">
            {detail.calories}
          </span>
          <span className="stat-label">Calorías</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⏱</span>
          <span className="stat-value" data-testid="detail-duration">
            {workout.duration}
          </span>
          <span className="stat-label">Minutos</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📊</span>
          <span className="stat-value" data-testid="detail-level">
            {workout.level}
          </span>
          <span className="stat-label">Nivel</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">👤</span>
          <span className="stat-value instructor-name" data-testid="detail-instructor">
            {detail.instructor}
          </span>
          <span className="stat-label">Instructor</span>
        </div>
      </div>

      <section className="detail-exercises" data-testid="exercises-section">
        <h3 className="section-title">Ejercicios</h3>
        <ul className="exercises-list">
          {detail.exercises.map((ex, idx) => (
            <li key={idx} className="exercise-item" data-testid={`exercise-${idx}`}>
              <span className="exercise-num">{idx + 1}</span>
              <div className="exercise-info">
                <strong className="exercise-name">{ex.name}</strong>
                <div className="exercise-meta">
                  <span>{ex.sets} series</span>
                  {ex.reps && <span>· {ex.reps} reps</span>}
                  <span>· {ex.duration}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="detail-extra">
        <div className="extra-block" data-testid="equipment-section">
          <h3 className="section-title">Equipamiento</h3>
          <ul className="tags-list">
            {detail.equipment.map((eq, i) => (
              <li key={i} className="tag">{eq}</li>
            ))}
          </ul>
        </div>
        <div className="extra-block" data-testid="muscles-section">
          <h3 className="section-title">Músculos trabajados</h3>
          <ul className="tags-list">
            {detail.muscleGroups.map((m, i) => (
              <li key={i} className="tag tag-muscle">{m}</li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}

export default WorkoutDetail;
