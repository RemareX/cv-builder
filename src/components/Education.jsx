import React, { useState } from 'react';
import { GraduationCap, Edit, Save, Plus, Trash2 } from 'lucide-react';
import '../styles/Education.css';

const Education = ({ data, onUpdate, isEditing, setIsEditing }) => {
    const [formData, setFormData] = useState(data);

    const addEducation = () => {
        setFormData([...formData, { school: '', degree: '', startDate: '', endDate: '', id: Date.now() }]);
    };

    const removeEducation = (id) => {
        setFormData(formData.filter(edu => edu.id !== id));
    };

    const updateEducation = (id, field, value) => {
        setFormData(formData.map(edu =>
            edu.id === id ? { ...edu, [field]: value } : edu
        ));
    };

    const handleSubmit = () => {
        onUpdate(formData);
        setIsEditing(false);
    };

    const handleEdit = () => {
        setFormData(data.length > 0 ? data : [{ school: '', degree: '', startDate: '', endDate: '', id: Date.now() }]);
        setIsEditing(true);
    };

    if (isEditing) {
        return (
            <div className="education">
                <div className="section-header">
                    <div className="section-title-wrapper">
                        <GraduationCap className="section-icon" />
                        <h2 className="section-title">Education</h2>
                    </div>
                    <button onClick={addEducation} className="add-btn">
                        <Plus size={16} />
                        Add
                    </button>
                </div>
                <div className="entries-container">
                    {formData.map((edu) => (
                        <div key={edu.id} className="entry-card">
                            <button
                                onClick={() => removeEducation(edu.id)}
                                className="remove-btn"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">School/University</label>
                                    <input
                                        type="text"
                                        value={edu.school}
                                        onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                                        className="form-input"
                                        placeholder="Harvard University"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Degree/Title</label>
                                    <input
                                        type="text"
                                        value={edu.degree}
                                        onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                        className="form-input"
                                        placeholder="Bachelor of Computer Science"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Start Date</label>
                                    <input
                                        type="text"
                                        value={edu.startDate}
                                        onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                                        className="form-input"
                                        placeholder="2018"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">End Date</label>
                                    <input
                                        type="text"
                                        value={edu.endDate}
                                        onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                                        className="form-input"
                                        placeholder="2022"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="btn-group">
                    <button onClick={handleSubmit} className="btn-primary">
                        <Save size={16} />
                        Save
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="education">
            <div className="section-header">
                <div className="section-title-wrapper">
                    <GraduationCap className="section-icon" />
                    <h2 className="section-title">Education</h2>
                </div>
                <button onClick={handleEdit} className="edit-btn">
                    <Edit size={16} />
                    Edit
                </button>
            </div>
            <div className="education-display">
                {data.length > 0 ? data.map((edu) => (
                    <div key={edu.id} className="education-item">
                        <h3>{edu.degree || 'Degree Title'}</h3>
                        <p>{edu.school || 'School Name'}</p>
                        <p className="date">
                            {edu.startDate || 'Start'} - {edu.endDate || 'End'}
                        </p>
                    </div>
                )) : (
                    <p className="no-data">No education added yet.</p>
                )}
            </div>
        </div>
    );
};

export default Education;