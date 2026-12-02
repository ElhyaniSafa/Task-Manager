
function TaskItem({ task, onTerminer, onSupprimer }) {
  return (
    <div>
      <h3>{task.titre}</h3>

      <p>{task.description}</p>

      <p>
        Etat : {task.terminee ? "Terminée" : "En cours"}
      </p>

      <button onClick={onTerminer}>
        Terminer
      </button>

      <button onClick={onSupprimer}>
        Supprimer
      </button>
    </div>
  );
}

export default TaskItem;
