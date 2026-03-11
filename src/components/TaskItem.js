import React from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

function TaskItem({ task, toggleTask, removeTask }) {
  return (
    <li className="task">
      <span
        onClick={() => toggleTask(task.id)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {task.text}
      </span>

      <div>
        <button onClick={() => removeTask(task.id)}>
          <FaTrash />
        </button>

        <button>
          <FaEdit />
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
