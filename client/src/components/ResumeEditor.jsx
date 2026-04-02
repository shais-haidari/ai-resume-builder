import React from 'react';

const ResumeEditor = ({ resumeData, setResumeData }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setResumeData((prev) => ({
            ...prev,
            content: {
                ...prev.content,
                [name]: value,
            },
        }));
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md h-full overflow-y-auto w-full">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Resume</h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input
                        type="text"
                        name="fullName"
                        value={resumeData.content?.fullName || ''}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                        placeholder="John Doe"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Job Title</label>
                    <input
                        type="text"
                        name="jobTitle"
                        value={resumeData.content?.jobTitle || ''}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                        placeholder="Software Engineer"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Summary</label>
                    <textarea
                        name="summary"
                        value={resumeData.content?.summary || ''}
                        onChange={handleChange}
                        rows={4}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                        placeholder="Experienced professional with..."
                    />
                </div>
                {/* Add more fields (Experience, Education, Skills) as needed for the builder */}
            </div>
        </div>
    );
};

export default ResumeEditor;
