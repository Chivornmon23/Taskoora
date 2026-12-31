// //Display an individual assignment.
// function TaskItem({ task, onDeleteTask, onToggleComplete}) {
//   return (
//     <article>
//       <h3>{task.title}</h3>

//       <p>Subject: {task.subject}</p>
//       <p>Priority: {task.priority}</p>
//       <p>Status: {task.status}</p>

//       {/* TODO: Add Delete button */}
//       <button type="button" onClick={() => onDeleteTask(task.id)}>Delete</button>
//       {/* TODO: Add Complete button */}
//       <button type="button" onClick={() => onToggleComplete(task.id)}>Complete</button>
//     </article>
//   );
// }

// export default TaskItem;

function TaskItem({task, onDeleteTask, onToggleComplete}){
  return(
    <article>
      <h3>{task.title}</h3>

      <p>Subject: {task.subject}</p>
      <p>Priority: {task.priority}</p>
      <p>Status: {task.status}</p>
      <button onClick={() => onDeleteTask(task.id)}>Delete</button>
      <button onClick={() => onToggleComplete(task.id)}>Complete</button>
    </article>
  )
}
export default TaskItem