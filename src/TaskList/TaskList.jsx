
import TaskItem from "./TaskItem/TaskItem";

function TaskList({ taches, setTaches }) {

  function terminerTache(id) {
    setTaches(
      taches.map(t =>
        t.id === id ? { ...t, terminee: true } : t
      )
    );
  }

  function supprimerTache(id) {
    setTaches(taches.filter(t => t.id !== id));
  }

  return (
    <div>
      <h2>Liste des tâches</h2>

      {taches.map(t => (
        <TaskItem
          key={t.id}
          task={t}
          onTerminer={() => terminerTache(t.id)}
          onSupprimer={() => supprimerTache(t.id)}
        />
      ))}
    </div>
  );
}

export default TaskList;
