// src/components/EditTaskModal.jsx
import React, { useState, useEffect } from 'react';

const EditTaskModal = ({ task, onSave, onClose }) => {
    // 1. Local state initialized with the props.task data
    const [formData, setFormData] = useState(task);
    const [error, setError] = useState('');

    // Update form data if the task prop changes (useful if the modal is reused)
    useEffect(() => {
        setFormData(task);
    }, [task]);

    if (!task) return null; // Don't render if no task is passed

    // 2. Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    // 3. Handle submission
    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!formData.title || !formData.description || !formData.dueDate) {
            setError('Title, Description, and Due Date are required.');
            return;
        }

        // Pass the updated task object to the parent's onSave function
        onSave(formData);
        onClose(); // Close the modal
    };

    return (
        // Modal Backdrop
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
            {/* Modal Content */}
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg p-6 relative">
                <h2 className="text-2xl font-bold mb-6 text-indigo-700">Edit Task: {task.title}</h2>
                
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl font-bold"
                >
                    &times; {/* Close button */}
                </button>

                <form onSubmit={handleSubmit}>
                    {error && <p className="text-red-500 mb-4">{error}</p>}
                    
                    <div className="space-y-4">
                        
                        {/* Title Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title*</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                required
                            />
                        </div>

                        {/* Description Textarea */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description*</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="2"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                required
                            ></textarea>
                        </div>
                        
                        {/* Due Date & Priority Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {/* Due Date Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Due Date*</label>
                                <input
                                    type="date"
                                    name="dueDate"
                                    value={formData.dueDate}
                                    onChange={handleChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    required
                                />
                            </div>

                            {/* Priority Selector */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Priority</label>
                                <select
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                >
                                    <option value="Urgent">Urgent</option>
                                    <option value="High">High</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Low">Low</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="mt-6 w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditTaskModal;