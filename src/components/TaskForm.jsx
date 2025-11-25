// src/components/TaskForm.jsx
import React, { useState } from 'react';

const TaskForm = ({ onAddTask }) => {
    // 1. State for form inputs
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Medium'); // Default priority
    const [dueDate, setDueDate] = useState('');
    const [error, setError] = useState('');

    // 2. Handle Form Submission and Validation
    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Validation for required fields
        if (!title || !description || !dueDate) {
            setError('Title, Description, and Due Date are required.');
            return;
        }

        // Create the new task object
        const newTask = {
            id: Date.now(), // Simple unique ID
            title,
            description,
            priority,
            dueDate,
            status: 'pending', // Default status
        };

        // Call the function passed from the parent to add the task
        onAddTask(newTask);

        // 3. Clear form after submission
        setTitle('');
        setDescription('');
        setPriority('Medium');
        setDueDate('');
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 bg-white rounded-lg shadow-xl mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-indigo-700">Add New Task</h2>
            
            {error && <p className="text-red-500 mb-4">{error}</p>}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Title Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Title*</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        placeholder="Task Title (Required)"
                    />
                </div>

                {/* Due Date Input */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Due Date*</label>
                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    />
                </div>

                {/* Description Textarea */}
                <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Description*</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="2"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        placeholder="Detailed description of the task (Required)"
                    ></textarea>
                </div>

                {/* Priority Selector */}
                <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Priority</label>
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                    >
                        <option value="Urgent">Urgent</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="mt-6 w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
                Add Task
            </button>
        </form>
    );
};

export default TaskForm;