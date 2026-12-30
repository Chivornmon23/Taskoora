import React, { useState } from 'react';
//TaskForm collects user input and creates a new task (sending it up to App.jsx via onAddTask).
function TaskForm({onAddTask}){
    
    const [form, setForm] = useState({
        title: "", 
        subject: "",
        priority: "Medium",
    }); 

    function handleSubmit(e){
        e.preventDefault();

        // TODO: Validate the form
        if(!form.title.trim() || !form.subject.trim() || !form.priority) return; 
        // TODO: Create a new task object
        onAddTask({
            ...form, 
            title: form.title.trim(),
            subject: form.subject.trim(),
            priority: form.priority.trim(),
            status: "Pending"
        });
        // TODO: Send the new task to App.jsx
        setForm({title: "", subject: "", priority: ""});
        console.log(form)
    }
    
    function handleChange(e){
        const { name , type , value } = e.target;
        setForm((prev) => ({
            ...prev, 
            [name]: type === "number" ? Number(value) : value,
        }))
    }
    return (
        <form onSubmit={handleSubmit}> 
            <label>Title</label>
            <input
                name="title"
                type="text"
                placeholder='Assignment II - Linear Alegbra'
                value={form.title}
                onChange={handleChange}
            /><br></br>
            <label>Subject</label>
            <input
                name="subject"
                type="text"
                placeholder='Math For Computing'
                value={form.subject}
                onChange={handleChange}
            /> <br></br>
            <label>Priority</label>
            <input
                name="priority"
                type="text"
                placeholder='Medium'
                value={form.priority}
                onChange={handleChange}
            />
            <button type="submit">Add Task</button>
        </form>
    )

}
export default TaskForm
