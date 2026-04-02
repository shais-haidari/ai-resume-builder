import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Sparkles, Zap, LayoutDashboard } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 text-gray-900 font-sans">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center bg-white/50 backdrop-blur-md sticky top-0 z-50 rounded-b-2xl shadow-sm border-b border-gray-100">
                <div className="flex items-center gap-2">
                    <div className="bg-blue-600 p-2 rounded-lg"><FileText className="text-white w-6 h-6" /></div>
                    <span className="text-xl font-extrabold tracking-tight text-gray-900">AI Resume Builder</span>
                </div>
                <div className="space-x-4">
                    <Link to="/templates" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Templates</Link>
                    <Link to="/dashboard" className="px-5 py-2.5 rounded-full bg-blue-600 text-white font-semibold shadow-md shadow-blue-200 hover:bg-blue-700 hover:shadow-lg transition-all duration-200">
                        Go to Dashboard
                    </Link>
                </div>
            </nav>

            <main className="container mx-auto px-6 pt-24 pb-16 text-center">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm border border-blue-100 shadow-sm animate-pulse">
                        <Sparkles className="w-4 h-4" /> Powered by AI
                    </div>
                    <h1 className="text-6xl font-extrabold leading-tight tracking-tight text-gray-900">
                        Craft Your Dream <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Resume</span><br /> in Minutes
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Create professional, ATS-friendly resumes with the help of artificial intelligence. Stand out from the crowd and land your dream job.
                    </p>
                    <div className="flex justify-center gap-4 pt-4">
                        <Link to="/builder" className="px-8 py-4 rounded-full bg-blue-600 text-white text-lg font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-200 flex items-center gap-2">
                            <Zap className="w-5 h-5" /> Start Building For Free
                        </Link>
                        <Link to="/dashboard" className="px-8 py-4 rounded-full bg-white text-gray-800 border-2 border-gray-200 text-lg font-bold hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 flex items-center gap-2">
                            <LayoutDashboard className="w-5 h-5" /> Dashboard
                        </Link>
                    </div>
                </div>

                {/* Placeholder for Hero Image / Visualization */}
                <div className="mt-20 max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 ring-1 ring-gray-900/5 aspect-video flex items-center justify-center bg-gradient-to-b from-gray-50 to-white relative">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586281380349-632531a73305?auto=format&fit=crop&q=80')] opacity-5 bg-cover bg-center"></div>
                    <p className="text-gray-400 font-medium text-xl z-10">Stunning Resume Templates Preview</p>
                </div>
            </main>
        </div>
    );
};

export default Home;
