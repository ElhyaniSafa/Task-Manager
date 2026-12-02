
import { useState } from "react";
import TaskList from "./TaskList/TaskList";

function App() {

  const [taches, setTaches] = useState([
    {
      id: 1,
      titre: "React",
      description: "Apprendre React",
      terminee: false
    },
    {
      id: 2,
      titre: "MongoDB",
      description: "Faire les exercices",
      terminee: true
    }
  ]);

  return (
    <div>
      <TaskList
        taches={taches}
        setTaches={setTaches}
      />
    </div>
  );
}

export default App;
