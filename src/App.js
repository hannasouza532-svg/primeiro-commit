import React, { useState } from "react";
import "./App.css";
import { FaTrash, FaEdit } from "react-icons/fa";
import TaskInput from "./components/TaskInput";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

function App() {

  const [tasks, setTasks] = useState({
    todo: [],
    doing: [],
    done: []
  });

  const addTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text: text
    };

    setTasks({
      ...tasks,
      todo: [...tasks.todo, newTask]
    });
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const sourceColumn = result.source.droppableId;
    const destColumn = result.destination.droppableId;

    const sourceItems = Array.from(tasks[sourceColumn]);
    const destItems = Array.from(tasks[destColumn]);

    const [removed] = sourceItems.splice(result.source.index, 1);

    destItems.splice(result.destination.index, 0, removed);

    setTasks({
      ...tasks,
      [sourceColumn]: sourceItems,
      [destColumn]: destItems
    });
  };

  return (
    <div className="container">

      <h1>Gerenciador de Tarefas</h1>

      <div className="input-area">
        <TaskInput addTask={addTask} />
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">

          {Object.entries(tasks).map(([columnId, columnTasks]) => (
            <Droppable droppableId={columnId} key={columnId}>
              {(provided) => (
                <div
                  className="column"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >

                  <h2>
                    {columnId === "todo"
                      ? "A Fazer"
                      : columnId === "doing"
                      ? "Fazendo"
                      : "Feito"}
                  </h2>

                  {columnTasks.map((task, index) => (
                    <Draggable
                      key={task.id}
                      draggableId={task.id}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          className="task"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >

                          <span>{task.text}</span>

                          <div className="icons">
                            <FaEdit />
                            <FaTrash />
                          </div>

                        </div>
                      )}
                    </Draggable>
                  ))}

                  {provided.placeholder}

                </div>
              )}
            </Droppable>
          ))}

        </div>
      </DragDropContext>

    </div>
  );
}

export default App;