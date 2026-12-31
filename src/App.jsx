import React, {useState} from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
function App(){
  const [tasks, setTasks] = useState([
    {
      id: 1, 
      title: "Review JavaScript",
      subject: "Programming",
      priority: "High",
      status: "Pending",
    }
  ]);
  // Add task function 
  function handleAddTask(newTask){
    setTasks((prev) => [
      ...prev,
      {
        ...newTask, // copies the existing newTask props
        id: crypto.randomUUID(), // assign a unique id 
      }
    ]);
  }
  // Delete task function 
  function handleDeleteTask(id){
    setTasks((prev) => prev.filter((task) => task.id !== id)); 
  }
  
  // Update Task status 
  // if a task is Pending, change it to Completed
  // if a task is Completed, change it to Pending

  function handleToggleComplete(id){
    setTasks(prev => prev.map((task) =>
      task.id === id ? {
        ...task, // copies the existing task props 
        // update the status by checking the current status
        // if it is Pending change to Completed; otherwise, Completed
        status: task.status === "Completed" 
          ? "Pending" : "Completed"
      }
      : task // if the id doesn't match, keep the same task props
    ));
  }
  return (
    <>
      <Header> </Header>
      <main>
        <TaskForm onAddTask={handleAddTask}></TaskForm>
        <TaskList 
          tasks={tasks}
          onDeleteTask={handleDeleteTask}
          onToggleComplete={handleToggleComplete}
        />
      </main>
    </>
  )

}
export default App