import React, { useState } from 'react';
import Header from "./components/Header";
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Review JavaScript",
      subject: "Programming",
      priority: "High",
      status: "Pending"
    }
  ]);

  // TODO 1: Create a function to add a task
  function handleAddTask(newTask){
    setTasks((prev) => [
      ...prev, 
      {...newTask, 
        id: crypto.randomUUID()
      }
    ]);
  }
  // TODO 2: Create a function to delete a task
  function handleDeleteTask(id){
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }
  // // TODO 3: Create a function to update task status
  function handleToggleComplete(id){
    setTasks(prev => 
      prev.map(task => 
        task.id === id 
          ? {
            ...task, 
            status: task.status === "Completed"
              ? "Pending"
              : "Completed"
          }
          : task
      )
    );
  }
  return (
    <>
      <Header />

      <main>

        <TaskForm onAddTask={handleAddTask}/>

        <TaskList 
          tasks={tasks}
          onDeleteTask={handleDeleteTask}
          onToggleComplete={handleToggleComplete}
        />
      </main>
    </>
  );
}

export default App;
