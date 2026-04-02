import React, { useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';

const ContentEditable = ({ value, onChange, className, tagName = 'div', placeholder }) => {
    const elementRef = useRef(null);

    useEffect(() => {
        if (elementRef.current && elementRef.current.innerText !== value) {
            // Set the inner text initially, or if value changes externally
            elementRef.current.innerText = value || '';
        }
    }, [value]);

    const handleBlur = () => {
        if (elementRef.current) {
            // Only trigger onChange if the new text is different than current prop value
            if (elementRef.current.innerText !== value) {
                onChange(elementRef.current.innerText);
            }
        }
    };

    const Tag = tagName;
    return (
        <Tag
            ref={elementRef}
            contentEditable
            suppressContentEditableWarning
            className={`outline-none cursor-text hover:bg-black/5 focus:bg-black/5 hover:ring-1 hover:ring-black/10 focus:ring-1 focus:ring-black/10 transition-all rounded p-0.5 -m-0.5 empty:before:content-[attr(data-placeholder)] empty:before:opacity-50 relative ${className}`}
            onBlur={handleBlur}
            data-placeholder={placeholder}
        />
    );
};

// Refactored to accept pageData explicitly and localized setPageData handler
const ResumePreview = ({ pageData, setPageData }) => {
    if (!pageData) return null;
    const content = pageData;

    const updateDetails = (key, value) => {
        setPageData({
            ...content,
            details: { ...content.details, [key]: value }
        });
    };

    const updateProfile = (value) => {
        setPageData({ ...content, profile: value });
    };

    const updateList = (listName, index, key, value) => {
        const newList = [...content[listName]];
        newList[index] = { ...newList[index], [key]: value };
        setPageData({ ...content, [listName]: newList });
    };

    const addListItem = (listName, newItem) => {
        setPageData({
            ...content,
            [listName]: [...(content[listName] || []), newItem]
        });
    };

    return (
        <div className="flex w-full h-full bg-white text-sm relative shrink-0">
            {/* LEFT COLUMN */}
            <div className="w-[35%] h-full bg-[#1A4C40] text-white p-8 flex flex-col gap-8">
                <div className="flex flex-col items-center">
                    {/* Profile Image placeholder */}
                    <div className="w-[120px] h-[120px] bg-white/20 rounded-full mb-6"></div>

                    <ContentEditable
                        tagName="h1"
                        className="text-3xl font-serif font-bold text-center w-full focus:bg-white/20 hover:bg-white/10 text-white"
                        value={content.details?.fullName}
                        onChange={v => updateDetails('fullName', v)}
                        placeholder="Full Name"
                    />

                    <div className="w-8 h-[1px] bg-white/40 my-4"></div>

                    <ContentEditable
                        tagName="p"
                        className="text-xs uppercase tracking-widest text-center focus:bg-white/20 hover:bg-white/10 text-white/90"
                        value={content.details?.jobTitle}
                        onChange={v => updateDetails('jobTitle', v)}
                        placeholder="Job Title"
                    />
                </div>

                <div className="text-white/90">
                    <h2 className="text-[15px] font-serif font-bold mb-3 border-b border-white/20 pb-1">Details</h2>
                    <div className="flex flex-col gap-3">
                        <div>
                            <ContentEditable
                                value={content.details?.address}
                                onChange={v => updateDetails('address', v)}
                                className="whitespace-pre-wrap text-xs leading-relaxed focus:bg-white/20 hover:bg-white/10"
                                placeholder="Address"
                            />
                        </div>
                        <div>
                            <ContentEditable
                                value={content.details?.phone}
                                onChange={v => updateDetails('phone', v)}
                                className="text-xs focus:bg-white/20 hover:bg-white/10"
                                placeholder="Phone"
                            />
                        </div>
                        <div>
                            <ContentEditable
                                value={content.details?.email}
                                onChange={v => updateDetails('email', v)}
                                className="text-xs focus:bg-white/20 hover:bg-white/10"
                                placeholder="Email"
                            />
                        </div>
                    </div>
                </div>

                <div className="group/section relative text-white/90">
                    <div className="flex items-center gap-2 mb-3 border-b border-white/20 pb-1">
                        <h2 className="text-[15px] font-serif font-bold">Skills</h2>
                        <button
                            onClick={() => addListItem('skills', { id: Date.now().toString(), name: 'New Skill', level: 50 })}
                            className="opacity-0 group-hover/section:opacity-100 p-0.5 hover:bg-white/20 rounded transition-opacity"
                            title="Add Skill"
                        >
                            <Plus className="w-4 h-4 text-white" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-3">
                        {content.skills?.map((skill, i) => (
                            <div key={skill.id}>
                                <ContentEditable
                                    value={skill.name}
                                    onChange={v => updateList('skills', i, 'name', v)}
                                    className="text-xs mb-1.5 focus:bg-white/20 hover:bg-white/10"
                                    placeholder="Skill"
                                />
                                <div className="w-full h-[3px] bg-white/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-white/80" style={{ width: `${skill.level}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="w-[65%] py-10 px-8 flex flex-col gap-8 text-gray-800">

                <div className="group/section">
                    <h2 className="text-[18px] font-serif font-bold mb-3 pb-1 border-gray-900 inline-block">Profile</h2>
                    <ContentEditable
                        value={content.profile}
                        onChange={v => updateProfile(v)}
                        className="text-[13px] leading-relaxed text-gray-700 whitespace-pre-wrap"
                        placeholder="Professional summary..."
                    />
                </div>

                <div className="group/section relative">
                    <div className="flex items-center gap-4 mb-4">
                        <h2 className="text-[18px] font-serif font-bold pb-1 border-gray-900 inline-block">Employment History</h2>
                        <button
                            onClick={() => addListItem('employmentHistory', { id: Date.now().toString(), jobTitle: 'New Job Title', employer: 'Employer, City', dateRange: 'Start - End', description: '• Description' })}
                            className="opacity-0 group-hover/section:opacity-100 p-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded flex items-center justify-center transition-opacity"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-6">
                        {content.employmentHistory?.map((job, i) => (
                            <div key={job.id} className="flex flex-col gap-0.5 relative group/item">
                                <div className="flex justify-between items-baseline mb-0.5">
                                    <ContentEditable
                                        value={job.jobTitle}
                                        onChange={v => updateList('employmentHistory', i, 'jobTitle', v)}
                                        className="font-bold text-[14px] text-gray-900"
                                        tagName="h3"
                                    />
                                </div>
                                <ContentEditable
                                    value={job.employer}
                                    onChange={v => updateList('employmentHistory', i, 'employer', v)}
                                    className="font-medium text-gray-700 text-[13px]"
                                    tagName="h4"
                                />
                                <ContentEditable
                                    value={job.dateRange}
                                    onChange={v => updateList('employmentHistory', i, 'dateRange', v)}
                                    className="text-[11px] text-gray-400 font-medium tracking-widest uppercase mt-1 mb-2"
                                />
                                <ContentEditable
                                    value={job.description}
                                    onChange={v => updateList('employmentHistory', i, 'description', v)}
                                    className="text-[13px] text-gray-700 whitespace-pre-wrap leading-relaxed"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="group/section relative">
                    <div className="flex items-center gap-4 mb-4">
                        <h2 className="text-[18px] font-serif font-bold pb-1 border-gray-900 inline-block">Education</h2>
                        <button
                            onClick={() => addListItem('education', { id: Date.now().toString(), degree: 'New Degree', school: 'School, City', dateRange: 'Start - End', description: '• Distinction/Description' })}
                            className="opacity-0 group-hover/section:opacity-100 p-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded flex items-center justify-center transition-opacity"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-6">
                        {content.education?.map((edu, i) => (
                            <div key={edu.id} className="flex flex-col gap-0.5 relative group/item">
                                <ContentEditable
                                    value={edu.degree}
                                    onChange={v => updateList('education', i, 'degree', v)}
                                    className="font-bold text-[14px] text-gray-900"
                                    tagName="h3"
                                />
                                <ContentEditable
                                    value={edu.school}
                                    onChange={v => updateList('education', i, 'school', v)}
                                    className="font-medium text-gray-700 text-[13px]"
                                    tagName="h4"
                                />
                                <ContentEditable
                                    value={edu.dateRange}
                                    onChange={v => updateList('education', i, 'dateRange', v)}
                                    className="text-[11px] text-gray-400 font-medium tracking-widest uppercase mt-1 mb-2"
                                />
                                <ContentEditable
                                    value={edu.description}
                                    onChange={v => updateList('education', i, 'description', v)}
                                    className="text-[13px] text-gray-700 whitespace-pre-wrap leading-relaxed"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="group/section relative">
                    <div className="flex items-center gap-4 mb-3">
                        <h2 className="text-[18px] font-serif font-bold pb-1 border-gray-900 inline-block">References</h2>
                        <button
                            onClick={() => addListItem('references', { id: Date.now().toString(), name: 'Reference Name', contactInfo: 'email@example.com | 555-555-5555' })}
                            className="opacity-0 group-hover/section:opacity-100 p-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded flex items-center justify-center transition-opacity"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-4">
                        {content.references?.map((ref, i) => (
                            <div key={ref.id} className="flex flex-col gap-0.5 relative group/item">
                                <ContentEditable
                                    value={ref.name}
                                    onChange={v => updateList('references', i, 'name', v)}
                                    className="font-bold text-[14px] text-gray-900"
                                />
                                <ContentEditable
                                    value={ref.contactInfo}
                                    onChange={v => updateList('references', i, 'contactInfo', v)}
                                    className="text-[13px] text-gray-600"
                                />
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ResumePreview;
