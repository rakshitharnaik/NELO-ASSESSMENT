// src/pages/TaskDashboard.jsx
import React, { useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskFilter from '../components/TaskFilter'; // NEW: Import the Filter component

const initialTasks = [
    // Two initial tasks for testing filter/search functionality
    { 
        id: 1, 
        title: "NELO Assessment Setup", 
        description: "Verify all React/Tailwind configs are working correctly.", 
        priority: "Urgent", 
        dueDate: "2025-11-26", 
        status: "pending" 
    },
    { 
        id: 2, 
        title: "Finalize Task Manager Design", 
        description: "Review and approve Tailwind design components.", 
        priority: "Medium", 
        dueDate: "2025-11-28", 
        status: "completed" 
    },
];

const TaskDashboard = () => {
    const [tasks, setTasks] = useState(initialTasks);
    
    // --- NEW: Filter State ---
    const [filterConfig, setFilterConfig] = useState({
        searchTerm: '',
        status: 'All', // 'All', 'pending', 'completed'
        priority: 'All' // 'All', 'Urgent', 'High', 'Medium', 'Low'
    });

    // CRUD: CREATE
    const addTask = (newTask) => {
        setTasks(prevTasks => [...prevTasks, newTask]);
    };

    // CRUD: DELETE
    const deleteTask = (id) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
        }
    };

    // CRUD: UPDATE (Toggle Status)
    const toggleTaskStatus = (id) => {
        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === id 
                    ? { ...task, status: task.status === 'pending' ? 'completed' : 'pending' }
                    : task
            )
        );
    };

    // --- NEW: Combined Filtering and Search Logic ---
    const getFilteredTasks = () => {
        return tasks.filter(task => {
            
            // 1. Filter by Status
            if (filterConfig.status !== 'All' && task.status !== filterConfig.status) {
                return false;
            }
            
            // 2. Filter by Priority
            if (filterConfig.priority !== 'All' && task.priority !== filterConfig.priority) {
                return false;
            }
            
            // 3. Filter by Text Search (Title OR Description)
            if (filterConfig.searchTerm) {
                const term = filterConfig.searchTerm.toLowerCase();
                const titleMatch = task.title.toLowerCase().includes(term);
                const descMatch = task.description.toLowerCase().includes(term);
                if (!titleMatch && !descMatch) {
                    return false;
                }
            }
            
            return true; // Task passes all criteria
        });
    };

    const filteredTasks = getFilteredTasks(); // Calculate filtered tasks here


    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-extrabold text-indigo-800 mb-6 max-w-4xl mx-auto">
                Task Manager Dashboard
            </h1>

            <div className="max-w-4xl mx-auto">
                {/* Task Creation Form */}
                <TaskForm onAddTask={addTask} />
                
                {/* --- RENDER NEW FILTER COMPONENT --- */}
                <TaskFilter 
                    filterConfig={filterConfig}
                    setFilterConfig={setFilterConfig} // Pass the setter function down
                />
            </div>

            {/* Task List Display (Now maps over filteredTasks) */}
            <div className="max-w-4xl mx-auto mt-10">
                <h2 className="text-3xl font-bold mb-4 text-gray-700">
                    Tasks ({filteredTasks.length} / {tasks.length})
                </h2>
                
                <div className="space-y-4">
                    {filteredTasks.length === 0 ? (
                        <p className="p-4 bg-yellow-100 text-yellow-800 rounded">
                            No tasks match your current filter and search criteria.
                        </p>
                    ) : (
                        filteredTasks.map(task => (
                            <div key={task.id} className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm flex justify-between items-center">
                                {/* Task Details */}
                                <div>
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
                                
                                {/* Action Buttons */}
                                <div>
                                    <button className="text-blue-500 hover:text-blue-700 mr-2">Edit</button>
                                    <button 
                                        onClick={() => deleteTask(task.id)}
                                        className="text-red-500 hover:text-red-700 mr-2"
                                    >
                                        Delete
                                    </button>
                                    <button 
                                        onClick={() => toggleTaskStatus(task.id)}
                                        className={`font-semibold text-white px-3 py-1 rounded ${task.status === 'pending' ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500 hover:bg-gray-600'}`}
                                    >
                                        {task.status === 'pending' ? 'Complete' : 'Pending'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskDashboard;