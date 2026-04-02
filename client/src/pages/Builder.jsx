import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Save, CheckCircle2, LayoutTemplate, Plus, File, Trash2, Edit2 } from 'lucide-react';
import ResumePreview from '../components/ResumePreview';

const Builder = () => {
    // Helper to generate a blank page structure mimicking the template layout needs
    const generateBlankPage = (id) => ({
        id: id || Date.now().toString(),
        title: 'New Page', // Used for the sidebar only
        content: {
            details: {
                fullName: '',
                jobTitle: '',
                address: '',
                phone: '',
                email: '',
            },
            profile: '',
            skills: [],
            employmentHistory: [],
            education: [],
            references: []
        }
    });

    const [resumeData, setResumeData] = useState({
        title: 'Untitled Resume',
        template: 'modern',
        pages: [
            {
                id: 'page-1',
                title: 'Page 1',
                content: {
                    details: {
                        fullName: 'Sophie Walton',
                        jobTitle: 'Customer Service Representative',
                        address: '32600 42nd Ave SW\nSeattle, WA 98116\nUnited States',
                        phone: '(206) 742-5187',
                        email: 'hw12@yahoo.com',
                    },
                    profile: 'Dedicated Customer Service Representative dedicated to providing quality care for ultimate customer satisfaction. Proven ability to establish and maintain excellent communication and relationships with clients. Adept in general accounting and finance transactions. Dedicated to identifying customer needs and delivering effective solutions to all problems. Excellent time management skills combined with a superior knowledge of the customer service industry. Bilingual, hardworking, and ready to join my next team.',
                    skills: [
                        { id: '1', name: 'Excellent Communication Skills', level: 100 },
                        { id: '2', name: 'Troubleshooting Skills', level: 90 },
                        { id: '3', name: 'Multitasking Skills', level: 85 },
                        { id: '4', name: 'Mediation and Negotiation Skills', level: 90 },
                        { id: '5', name: 'Marketing Strategies', level: 75 },
                    ],
                    employmentHistory: [
                        {
                            id: '1',
                            jobTitle: 'Branch Customer Service Representative',
                            employer: 'AT&T Inc. , Seattle',
                            dateRange: 'AUGUST 2014 - SEPTEMBER 2019',
                            description: '• Maintained up to date knowledge of products and services.\n• Handled customer calls and responded to queries about services, product malfunctions, promotions, and billing.\n• Worked to address all customer concerns in a timely and effective manner.\n• Handled large volume of calls on a day to day basis with a sense of calm and good work ethic.\n• Developed successful tactics to sell products and services to customers.'
                        },
                        {
                            id: '2',
                            jobTitle: 'Customer Service Representative',
                            employer: 'Gold Coast Hotel, Seattle',
                            dateRange: 'AUGUST 2012 - AUGUST 2014',
                            description: '• Greeted customers with enthusiasm and a delightful and helpful attitude.\n• Provided guests and potential guests with up to date information about hotel and promotional offerings.\n• Effectively sold rooms to walk-in customers.\n• Responded to guest complaints in a professional and effective way.\n• Processed payments and informed hotel staff of room status and availability.'
                        }
                    ],
                    education: [
                        {
                            id: '1',
                            degree: 'Bachelor of Communications',
                            school: 'University of Seattle, Seattle',
                            dateRange: 'AUGUST 2007 - MAY 2011',
                            description: '• Graduated with High Honors.'
                        },
                        {
                            id: '2',
                            degree: 'High School Diploma',
                            school: 'Hartwick High School, Hartwick',
                            dateRange: 'SEPTEMBER 2003 - MAY 2007',
                            description: ''
                        }
                    ],
                    references: [
                        {
                            id: '1',
                            name: 'Marissa Leeds from Gold Coast Hotel',
                            contactInfo: 'mleeds@goldcoast.com | 732-189-0909'
                        },
                        {
                            id: '2',
                            name: 'George Kenny from AT&T',
                            contactInfo: 'gkenny@att.com | 888-897-0221'
                        }
                    ]
                }
            }
        ]
    });

    const [editingPageId, setEditingPageId] = useState(null);

    const handleSave = async () => {
        // Integrate with backend API later
        console.log('Saving resume...', resumeData);
    };

    const addPage = () => {
        const newPage = generateBlankPage();
        newPage.title = `Page ${resumeData.pages.length + 1}`;
        setResumeData(prev => ({
            ...prev,
            pages: [...prev.pages, newPage]
        }));
    };

    const deletePage = (pageId, event) => {
        event.stopPropagation(); // Prevent trigger scrolling
        if (resumeData.pages.length === 1) {
            alert("You cannot delete the only page in your resume.");
            return;
        }
        if (window.confirm("Are you sure you want to delete this page? This action cannot be undone.")) {
            setResumeData(prev => ({
                ...prev,
                pages: prev.pages.filter(page => page.id !== pageId)
            }));
        }
    };

    const renamePage = (pageId, newTitle) => {
        setResumeData(prev => ({
            ...prev,
            pages: prev.pages.map(page =>
                page.id === pageId ? { ...page, title: newTitle } : page
            )
        }));
    };

    const updatePageData = (pageId, newPageContent) => {
        setResumeData(prev => ({
            ...prev,
            pages: prev.pages.map(page =>
                page.id === pageId
                    ? { ...page, content: newPageContent }
                    : page
            )
        }));
    };

    // Helper to scroll to a specific page
    const scrollToPage = (pageId) => {
        const element = document.getElementById(`page-${pageId}`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
            {/* Top Navigation */}
            <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10 shrink-0">
                <div className="flex items-center gap-4">
                    <Link to="/dashboard" className="text-gray-500 hover:text-gray-900 transition-colors p-2 hover:bg-gray-100 rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <input
                        type="text"
                        value={resumeData.title}
                        onChange={(e) => setResumeData({ ...resumeData, title: e.target.value })}
                        className="text-xl font-bold text-gray-900 bg-transparent border-none focus:ring-0 p-0 outline-none w-64 border-b-2 border-transparent focus:border-blue-500 hover:border-gray-300 transition-colors"
                    />
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500 hidden md:flex items-center gap-1.5 ">
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Auto-saved
                    </span>
                    <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold rounded-xl transition-colors shadow-sm">
                        <Save className="w-4 h-4" /> Save
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md shadow-blue-200 transition-colors">
                        <Download className="w-4 h-4" /> Export PDF
                    </button>
                </div>
            </nav>

            <div className="flex-1 flex overflow-hidden">
                {/* Left Sidebar: Page Manager */}
                <div className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0 z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <h3 className="font-semibold text-gray-800 text-sm uppercase tracking-wider">Pages ({resumeData.pages.length})</h3>
                        <button onClick={addPage} className="p-1.5 hover:bg-gray-200 bg-gray-100 rounded-md text-gray-600 transition-colors" title="Add New Page">
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {resumeData.pages.map((page, index) => (
                            <div
                                key={page.id}
                                onClick={() => scrollToPage(page.id)}
                                className="group cursor-pointer rounded-xl border-2 border-transparent hover:border-blue-500 hover:bg-blue-50 bg-white shadow-sm ring-1 ring-gray-200 p-3 transition-all duration-200 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <div className="bg-gray-100 p-2 rounded-lg group-hover:bg-white group-hover:text-blue-600 transition-colors shrink-0">
                                        <File className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        {editingPageId === page.id ? (
                                            <input
                                                type="text"
                                                autoFocus
                                                defaultValue={page.title || `Page ${index + 1}`}
                                                onBlur={(e) => {
                                                    renamePage(page.id, e.target.value);
                                                    setEditingPageId(null);
                                                }}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                        renamePage(page.id, e.target.value);
                                                        setEditingPageId(null);
                                                    }
                                                }}
                                                onClick={(e) => e.stopPropagation()} // Prevent scroll trigger while editing
                                                className="w-full font-semibold text-gray-800 text-sm bg-transparent border-b border-blue-500 focus:outline-none"
                                            />
                                        ) : (
                                            <h4 className="font-semibold text-gray-800 text-sm truncate pr-2">{page.title || `Page ${index + 1}`}</h4>
                                        )}
                                        {editingPageId !== page.id && <p className="text-xs text-gray-400 mt-0.5">Click to view</p>}
                                    </div>
                                </div>

                                {/* Actions: Rename & Delete */}
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setEditingPageId(page.id); }}
                                        className="p-1.5 hover:bg-blue-100 text-blue-600 rounded"
                                        title="Rename Page"
                                    >
                                        <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        onClick={(e) => deletePage(page.id, e)}
                                        className="p-1.5 hover:bg-red-100 text-red-600 rounded"
                                        title="Delete Page"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={addPage}
                            className="w-full mt-4 flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all group"
                        >
                            <div className="bg-white rounded-full p-2 mb-2 shadow-sm group-hover:scale-110 transition-transform">
                                <Plus className="w-5 h-5" />
                            </div>
                            <span className="font-medium text-sm">Add New Page</span>
                        </button>
                    </div>
                </div>

                {/* Workspace: Rendering Pages */}
                <div className="flex-1 bg-gray-100 overflow-y-auto p-4 md:p-8 flex flex-col items-center custom-scrollbar relative">
                    <div className="fixed bottom-8 right-8 z-20">
                        <button className="bg-white rounded-full shadow-lg border border-gray-200 px-6 py-3 font-medium text-gray-700 flex items-center gap-2 hover:bg-gray-50 transition-colors">
                            <LayoutTemplate className="w-4 h-4" /> Change Template
                        </button>
                    </div>

                    <div className="flex flex-col gap-12 pb-24">
                        {resumeData.pages.map((page, index) => (
                            <div id={`page-${page.id}`} key={page.id} className="relative group/page">
                                {/* Page Number Indicator styling */}
                                <div className="absolute -left-12 top-0 h-full flex flex-col items-center opacity-0 group-hover/page:opacity-100 transition-opacity">
                                    <div className="bg-white text-gray-500 font-bold text-xs px-2 py-1 rounded-full shadow-sm border border-gray-200">
                                        {index + 1}
                                    </div>
                                    <div className="w-px bg-gray-300 flex-1 my-2"></div>
                                </div>

                                {/* Pass localized state updating to the specific page component */}
                                {/* Wrapped in a strict A4 size container wrapper to enforce non-growing heights */}
                                <div className="w-[210mm] h-[297mm] bg-white shadow-2xl relative shrink-0 overflow-hidden ring-1 ring-gray-200">
                                    {/* Indicator for overflow so users know content is cut off */}
                                    <div className="absolute top-2 right-2 px-2 py-1 bg-red-100 text-red-600 text-[10px] font-bold rounded shadow-sm opacity-0 pointer-events-none transition-opacity flex items-center gap-1 z-50">
                                        Overflowing Content Below
                                    </div>
                                    <ResumePreview
                                        pageData={page.content}
                                        setPageData={(newContent) => updatePageData(page.id, newContent)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Builder;
