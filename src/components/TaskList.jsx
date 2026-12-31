// //Display all assignments.  
// import TaskItem from "./TaskItem"
// function TaskList({tasks, onDeleteTask, onToggleComplete}){
//     return (
//         <section>
//             <h2>Assignment</h2>

import TaskItem from "./TaskItem"

//             {tasks.length === 0 
//                 ? (<p>No Assignments yet.</p>) 
//                 : (tasks.map((task) => 
//                 (<TaskItem 
//                     key={task.id} 
//                     task={task}
//                     onDeleteTask={onDeleteTask}
//                     onToggleComplete={onToggleComplete}
//                 ></TaskItem>
//             ))
//         )}
//         </section>
//     );
// }
// export default TaskList

function TaskList ({tasks, onDeleteTask, onToggleComplete}){
    return (
        <section>
            <h2>Assignment</h2>
            {tasks.length === 0 
                ? (<p>No Assignments yet.</p>) 
                : (tasks.map((task) => (<TaskItem
                    key={task.id}
                    task={task}
                    onDeleteTask={onDeleteTask}
                    onToggleComplete={onToggleComplete}
            ></TaskItem>)))}
        </section>
    )
}
export default TaskList