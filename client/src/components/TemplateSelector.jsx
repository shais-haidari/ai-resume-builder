import React from 'react';

const TemplateSelector = ({ selected, onSelect }) => {
    const templates = [
        { id: 'modern', name: 'Modern', description: 'Clean and professional' },
        { id: 'creative', name: 'Creative', description: 'Stand out from the crowd' },
        { id: 'minimalist', name: 'Minimalist', description: 'Simple and elegant' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {templates.map((template) => (
                <div
                    key={template.id}
                    onClick={() => onSelect(template.id)}
                    className={`cursor-pointer rounded-xl border-2 p-6 transition-all duration-200 ${selected === template.id
                            ? 'border-blue-600 bg-blue-50 shadow-md ring-2 ring-blue-500 ring-offset-2'
                            : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                        }`}
                >
                    <div className="flex h-32 items-center justify-center rounded bg-gray-100 mb-4 overflow-hidden relative">
                        <div className="text-gray-400 opacity-50 font-bold text-xl">{template.name} Preview</div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">{template.description}</p>
                </div>
            ))}
        </div>
    );
};

export default TemplateSelector;
