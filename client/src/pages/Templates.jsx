import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import TemplateSelector from '../components/TemplateSelector';

const Templates = () => {
    const [selectedTemplate, setSelectedTemplate] = useState('modern');
    const navigate = useNavigate();

    const handleCreate = () => {
        // Integrate template selection logic to pass to builder
        navigate('/builder', { state: { template: selectedTemplate } });
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6">
            <div className="container mx-auto max-w-6xl">
                <header className="mb-12">
                    <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 font-medium mb-6 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                    </Link>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Choose a Template</h1>
                            <p className="text-lg text-gray-600 mt-2">Select a professionally designed template to start building.</p>
                        </div>
                        <button
                            onClick={handleCreate}
                            className="bg-gray-900 hover:bg-gray-800 text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 flex items-center gap-2"
                        >
                            Use Selection <CheckCircle2 className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <TemplateSelector selected={selectedTemplate} onSelect={setSelectedTemplate} />
                </section>
            </div>
        </div>
    );
};

export default Templates;
