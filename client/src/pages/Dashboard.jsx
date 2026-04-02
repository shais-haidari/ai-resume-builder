import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, FileText, Settings, LogOut, Loader2 } from 'lucide-react';
import apiService from '../services/api';

const Dashboard = () => {
    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // In a real app we would fetch from API based on auth
        // const fetchResumes = async () => {
        //   setLoading(true);
        //   try {
        //     const data = await apiService.getResumes();
        //     setResumes(data);
        //   } catch(e) { }
        //   setLoading(false);
        // }
        // fetchResumes();

        // For demo purposes, mock data
        setResumes([
            { _id: '1', title: 'Software Engineer Resume', template: 'modern', updatedAt: new Date().toISOString() },
            { _id: '2', title: 'Frontend Developer', template: 'creative', updatedAt: new Date(Date.now() - 86400000).toISOString() }
        ]);
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar Navigation */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex md:flex-col fixed h-full z-10">
                <div className="p-6 border-b border-gray-100 flex items-center gap-3">
                    <div className="bg-blue-600 p-2 rounded-lg"><FileText className="text-white w-5 h-5" /></div>
                    <h2 className="text-lg font-bold text-gray-900">AI Resume Builder</h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 text-blue-700 font-semibold">
                        <FileText className="w-5 h-5" /> My Resumes
                    </Link>
                    <Link to="/templates" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 font-medium transition-colors">
                        <PlusCircle className="w-5 h-5" /> Templates
                    </Link>
                </nav>
                <div className="p-4 border-t border-gray-100">
                    <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-600 font-medium transition-colors mt-auto">
                        <LogOut className="w-5 h-5" /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-8">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
                        <p className="text-gray-500 mt-1">Manage and edit your resumes</p>
                    </div>
                    <Link to="/builder" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md shadow-blue-200 transition-all duration-200 hover:-translate-y-0.5">
                        <PlusCircle className="w-5 h-5" /> Create New
                    </Link>
                </header>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {resumes.map((resume) => (
                            <div key={resume._id} className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl hover:border-gray-300 transition-all duration-300 group relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-600 transition-colors"><Settings className="w-4 h-4" /></button>
                                </div>
                                <div className="h-40 bg-gray-50 rounded-xl mb-6 border border-gray-100 flex items-center justify-center relative overflow-hidden group-hover:bg-blue-50/50 transition-colors">
                                    <FileText className="w-12 h-12 text-gray-300 group-hover:text-blue-300 transition-colors" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">{resume.title}</h3>
                                <p className="text-sm text-gray-500 mt-1 mb-6 flex items-center gap-1">Edited {new Date(resume.updatedAt).toLocaleDateString()}</p>
                                <div className="flex gap-3">
                                    <Link to={`/builder/${resume._id}`} className="flex-1 text-center bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-xl font-medium transition-colors">
                                        Edit
                                    </Link>
                                    <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 py-2 rounded-xl font-medium transition-colors">
                                        Download
                                    </button>
                                </div>
                            </div>
                        ))}

                        <Link to="/builder" className="bg-transparent border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 rounded-2xl flex flex-col items-center justify-center p-8 text-gray-500 hover:text-blue-600 transition-all group min-h-[320px]">
                            <div className="bg-white rounded-full p-4 shadow-sm group-hover:scale-110 transition-transform mb-4">
                                <PlusCircle className="w-8 h-8 group-hover:text-blue-600" />
                            </div>
                            <span className="font-semibold text-lg">Create New Resume</span>
                            <span className="text-sm mt-1 opacity-75">Start from scratch or use AI</span>
                        </Link>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
