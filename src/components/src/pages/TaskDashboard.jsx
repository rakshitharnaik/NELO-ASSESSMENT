// src/pages/TaskDashboard.jsx
import React, { useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskFilter from '../components/TaskFilter';
import EditTaskModal from '../components/EditTaskModal'; // NEW: Import the Edit Modal

const initialTasks = [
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
    const [filterConfig, setFilterConfig] = useState({
        searchTerm: '',
        status: 'All', 
        priority: 'All' 
    });
    
    // --- NEW: Modal and Editing State ---
    const [editingTask, setEditingTask] = useState(null); // Holds the task object being edited

    // CRUD: CREATE
    const addTask = (newTask) => {
        setTasks(prevTasks => [...prevTasks, newTask]);
    };

    // CRUD: UPDATE (Called by the modal when saving changes)
    const updateTask = (updatedTask) => {
        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === updatedTask.id ? updatedTask : task
            )
        );
        setEditingTask(null); // Close the modal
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

    // Filtering and Search Logic (as implemented in the last step)
    const getFilteredTasks = () => {
        return tasks.filter(task => {
            if (filterConfig.status !== 'All' && task.status !== filterConfig.status) {
                return false;
            }
            if (filterConfig.priority !== 'All' && task.priority !== filterConfig.priority) {
                return false;
            }
            if (filterConfig.searchTerm) {
                const term = filterConfig.searchTerm.toLowerCase();
                const titleMatch = task.title.toLowerCase().includes(term);
                const descMatch = task.description.toLowerCase().includes(term);
                if (!titleMatch && !descMatch) {
                    return false;
                }
            }
            return true;
        });
    };

    const filteredTasks = getFilteredTasks();

    // Handle Logout
    const handleLogout = () => {
        sessionStorage.removeItem('isLoggedIn');
        window.location.reload(); 
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            
            {/* Header with Logout Button */}
            <header className="flex justify-between items-center mb-6 max-w-4xl mx-auto">
                 <h1 className="text-4xl font-extrabold text-indigo-800">
                    Task Manager
                </h1>
                <button 
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition"
                >
                    Logout
                </button>
            </header>

            <div className="max-w-4xl mx-auto">
                <TaskForm onAddTask={addTask} />
                <TaskFilter 
                    filterConfig={filterConfig}
                    setFilterConfig={setFilterConfig}
                />
            </div>

            {/* Task List Display */}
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
                                    {/* UPDATED: Hooked up Edit button */}
                                    <button 
                                        onClick={() => setEditingTask(task)}
                                        className="text-blue-500 hover:text-blue-700 mr-2"
                                    >
                                        Edit
                                    </button>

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

            {/* --- RENDER EDIT MODAL (Conditional) --- */}
            {editingTask && (
                <EditTaskModal
                    task={editingTask}
                    onSave={updateTask}
                    onClose={() => setEditingTask(null)} // Close the modal
                />
            )}
        </div>
    );
};

export default TaskDashboard;