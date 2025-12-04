import { useState } from "react";
import "./App.css";

export const App = () => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [isedit, setIsEdit] = useState(false);
  const [index, setIndex] = useState(null);
  const [istask, setIstask] = useState(false);
  const [iscomplete, setIscomplete] = useState(true);

  const handleInput = (e) => {
    setTask(e.target.value);
  };
  const handleButton = () => {
    if (task.length > 0) {
      setIscomplete(true);
      setTasks([...tasks, { text: task, completed: false }]);
      setTask("");
      setIstask(false);
    } else {
      setIstask(true);
    }
  };
  const handleEdit = (index) => {
    setTask(tasks[index].text);
    setIndex(index);
    setIsEdit(true);
  };
  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  const handleEditValue = () => {
    const new_tasks = [...tasks];
    new_tasks[index].text = task;
    setTasks(new_tasks);
    setTask("");
    setIsEdit(false);
  };
  const handleComplete = (index) => {
    if (!isedit) {
      const updated = [...tasks];
      updated[index].completed = !updated[index].completed;
      setTasks(updated);
      setTimeout(() => {
        handleDelete(index);
      }, 1000);
    } else {
      setIsEdit(true);
    }
  };
  return (
    <div className="container">
      <div className="card">
        <h1>ToDo List</h1>
        <input type="text" value={task} onChange={handleInput} />
        {isedit ? (
          <button
            onClick={handleEditValue}
            style={{
              backgroundColor: "yellow",
            }}
          >
            edit
          </button>
        ) : (
          <button
            onClick={handleButton}
            style={{
              backgroundColor: "lightgreen",
            }}
          >
            Add
          </button>
        )}
        <p style={{ color: "red" }}>{istask ? "Add task" : ""}</p>
        <p style={{ color: "red" }}>{isedit ? "*complete edit action" : ""}</p>
        <div>
          {tasks.length > 0 ? (
            tasks.map((t, index) => (
              <p key={index}>
                {index + 1}.{" "}
                <span
                  style={{ textDecoration: t.completed ? "line-through" : "" }}
                >
                  {t.text} ===
                </span>
                <button
                  onClick={() => handleEdit(index)}
                  style={{
                    backgroundColor: "yellow",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  style={{
                    backgroundColor: "red",
                  }}
                >
                  Delete
                </button>
                <button
                  onClick={() => handleComplete(index)}
                  style={{ backgroundColor: "lightblue" }}
                >
                  Complete
                </button>
              </p>
            ))
          ) : (
            <p> no tasks added to show</p>
          )}
        </div>
      </div>
    </div>
  );
};
