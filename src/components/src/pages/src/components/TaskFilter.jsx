// src/components/TaskFilter.jsx
import React from 'react';

const TaskFilter = ({ filterConfig, setFilterConfig }) => {
    // Function to handle changes in search input, status, or priority
    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilterConfig(prevConfig => ({
            ...prevConfig,
            [name]: value,
        }));
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-xl mb-8 border border-gray-200">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">Filter & Search Tasks</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                
                {/* Search Input */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Search (Title/Desc)</label>
                    <input
                        type="text"
                        name="searchTerm"
                        value={filterConfig.searchTerm}
                        onChange={handleFilterChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        placeholder="Search by keyword..."
                    />
                </div>

                {/* Status Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <select
                        name="status"
                        value={filterConfig.status}
                        onChange={handleFilterChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                    >
                        <option value="All">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>

                {/* Priority Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Priority</label>
                    <select
                        name="priority"
                        value={filterConfig.priority}
                        onChange={handleFilterChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                    >
                        <option value="All">All Priorities</option>
                        <option value="Urgent">Urgent</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default TaskFilter;