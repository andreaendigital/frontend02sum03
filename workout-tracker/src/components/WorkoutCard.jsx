const CATEGORY_ICONS = {
  cardio: "🏃",
  fuerza: "🏋️",
  flexibilidad: "🧘",
};

const LEVEL_COLORS = {
  principiante: "level-green",
  intermedio: "level-yellow",
  avanzado: "level-red",
};

function WorkoutCard({ workout, onSelect }) {
  const icon = CATEGORY_ICONS[workout.category] || "🏅";
  const levelClass = LEVEL_COLORS[workout.level] || "level-gray";

  return (
    <article
      className="workout-card"
      data-testid={`workout-card-${workout.id}`}
      onClick={() => onSelect(workout)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onSelect(workout)}
      aria-label={`Ver detalles de ${workout.title}`}
    >
      <div className="card-icon">{icon}</div>
      <div className="card-body">
        <h2 className="card-title">{workout.title}</h2>
        <div className="card-meta">
          <span className="card-category" data-testid="card-category">
            {workout.category}
          </span>
          <span className={`card-level ${levelClass}`} data-testid="card-level">
            {workout.level}
          </span>
        </div>
        <div className="card-duration" data-testid="card-duration">
          ⏱ {workout.duration} min
        </div>
      </div>
      <button className="card-btn" tabIndex={-1} aria-hidden="true">
        Ver detalles →
      </button>
    </article>
  );
}

export default WorkoutCard;
