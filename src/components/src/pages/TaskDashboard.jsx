// src/pages/TaskDashboard.jsx
import React, { useState } from 'react';
import TaskForm from '../components/TaskForm';

const initialTasks = [
    // Starter task for display (CRUD Read)
    { 
        id: 1, 
        title: "NELO Assessment Setup", 
        description: "Verify all React/Tailwind configs are working correctly.", 
        priority: "Urgent", 
        dueDate: "2025-11-26", 
        status: "pending" 
    },
];

const TaskDashboard = () => {
    const [tasks, setTasks] = useState(initialTasks);

    // CRUD: CREATE (Passed to TaskForm)
    const addTask = (newTask) => {
        setTasks(prevTasks => [...prevTasks, newTask]);
        // Optional: Add alert or toast notification here
    };

    // --- NEW: CRUD DELETE Function ---
    const deleteTask = (id) => {
        // Confirmation dialog for better user experience
        if (window.confirm("Are you sure you want to delete this task?")) {
            // Filter the array: keep all tasks whose ID does NOT match the ID to be deleted
            setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
        }
    };

    // --- NEW: CRUD UPDATE (Toggle Status) Function ---
    const toggleTaskStatus = (id) => {
        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === id 
                    // If IDs match, spread the existing task and toggle the status property
                    ? { ...task, status: task.status === 'pending' ? 'completed' : 'pending' }
                    // Otherwise, return the task unchanged
                    : task
            )
        );
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-extrabold text-indigo-800 mb-6">
                Task Manager Dashboard
            </h1>

            {/* 1. Task Creation Form */}
            <div className="max-w-4xl mx-auto">
                <TaskForm onAddTask={addTask} />
            </div>

            {/* 2. Task List Display (CRUD Read) */}
            <div className="max-w-4xl mx-auto mt-10">
                <h2 className="text-3xl font-bold mb-4 text-gray-700">Current Tasks ({tasks.length})</h2>
                
                {tasks.length === 0 ? (
                    <p className="p-4 bg-yellow-100 text-yellow-800 rounded">No tasks found. Add a new one above!</p>
                ) : (
                    <div className="space-y-4">
                        {tasks.map(task => (
                            <div key={task.id} className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm flex justify-between items-center">
                                <div>
                                    {/* Line-through effect for completed tasks */}
                                    <h3 className={`text-xl font-semibold ${task.status === 'completed' ? 'line-through text-gray-500' : ''}`}>{task.title}</h3>
                                    <p className="text-gray-600 text-sm">{task.description}</p>
                                    <p className={`text-xs font-medium mt-1 inline-block px-2 py-0.5 rounded-full ${task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {task.status}
                                    </p>
                                    <span className="ml-4 text-xs font-medium text-indigo-600">
                                        Due: {task.dueDate}
                                    </span>
                                    <span className={`ml-4 text-xs font-bold ${task.priority === 'Urgent' ? 'text-red-600' : 'text-orange-600'}`}>
                                        Priority: {task.priority}
                                    </span>
                                </div>
                                
                                {/* Action Buttons - UPDATED */}
                                <div>
                                    <button className="text-blue-500 hover:text-blue-700 mr-2">Edit</button>
                                    
                                    {/* Hooked up the DELETE function */}
                                    <button 
                                        onClick={() => deleteTask(task.id)}
                                        className="text-red-500 hover:text-red-700 mr-2"
                                    >
                                        Delete
                                    </button>
                                    
                                    {/* Hooked up the TOGGLE STATUS function */}
                                    <button 
                                        onClick={() => toggleTaskStatus(task.id)}
                                        className={`font-semibold text-white px-3 py-1 rounded ${task.status === 'pending' ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500 hover:bg-gray-600'}`}
                                    >
                                        {task.status === 'pending' ? 'Complete' : 'Pending'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskDashboard;