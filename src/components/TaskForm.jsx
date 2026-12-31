import React, {useState} from 'react';

function TaskForm({onAddTask}){
    const [form, setForm] = useState({
        title: "",
        subject: "", 
        priority: "Medium",
    })
    function handleSubmit(e){
        e.preventDefault();

        //Validate the form 
        if(!form.title.trim() || !form.subject.trim() || !form.priority.trim()) return;
        // Send new task to App.jsx 
        onAddTask({
            ...form, 
            title: form.title.trim(),
            subject: form.subject.trim(),
            prioriity: form.priority.trim(),
            status: "Pending"
        }); 
        setForm({
            title: "",
            subject: "", 
            priority: "",
        })   
        console.log(form)     
    }
    function handleChange(e){
        const {name, type, value} = e.target;
        setForm(prev => ({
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
                placeholder='Enter assignment title'
                value={form.title}
                onChange={handleChange}
            /><br></br>
            <label>Subject</label>
            <input
                name="subject"
                type="text"
                placeholder='Enter subject'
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
