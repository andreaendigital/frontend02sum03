import { useState } from "react";
import Header from "./components/Header.jsx";
import WorkoutList from "./components/WorkoutList.jsx";
import WorkoutDetail from "./components/WorkoutDetail.jsx";
import "./App.css";

function App() {
  const [selectedWorkout, setSelectedWorkout] = useState(null);

  const handleSelectWorkout = (workout) => {
    setSelectedWorkout(workout);
  };

  const handleBack = () => {
    setSelectedWorkout(null);
  };

  return (
    <div className="app" data-testid="app-root">
      <Header onHome={handleBack} />
      <main className="app-main">
        {selectedWorkout ? (
          <WorkoutDetail workout={selectedWorkout} onBack={handleBack} />
        ) : (
          <WorkoutList onSelectWorkout={handleSelectWorkout} />
        )}
      </main>
      <footer className="app-footer">
        <p>© 2026 WorkoutTracker — Seguimiento de entrenamientos</p>
      </footer>
    </div>
  );
}

export default App;
