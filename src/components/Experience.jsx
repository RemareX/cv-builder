import React, { useState } from 'react';
import { Briefcase, Edit, Save, Plus, Trash2 } from 'lucide-react';
import '../styles/Experience.css';

const Experience = ({ data, onUpdate, isEditing, setIsEditing }) => {
    const [formData, setFormData] = useState(data);

    const addExperience = () => {
        setFormData([...formData, {
            company: '',
            position: '',
            responsibilities: '',
            startDate: '',
            endDate: '',
            id: Date.now()
        }]);
    };

    const removeExperience = (id) => {
        setFormData(formData.filter(exp => exp.id !== id));
    };

    const updateExperience = (id, field, value) => {
        setFormData(formData.map(exp =>
            exp.id === id ? { ...exp, [field]: value } : exp
        ));
    };

    const handleSubmit = () => {
        onUpdate(formData);
        setIsEditing(false);
    };

    const handleEdit = () => {
        setFormData(data.length > 0 ? data : [{
            company: '',
            position: '',
            responsibilities: '',
            startDate: '',
            endDate: '',
            id: Date.now()
        }]);
        setIsEditing(true);
    };

    if (isEditing) {
        return (
            <div className="experience">
                <div className="section-header">
                    <div className="section-title-wrapper">
                        <Briefcase className="section-icon" />
                        <h2 className="section-title">Professional Experience</h2>
                    </div>
                    <button onClick={addExperience} className="add-btn">
                        <Plus size={16} />
                        Add
                    </button>
                </div>
                <div className="entries-container">
                    {formData.map((exp) => (
                        <div key={exp.id} className="entry-card">
                            <button
                                onClick={() => removeExperience(exp.id)}
                                className="remove-btn"
                            >
                                <Trash2 size={16} />
                            </button>
                            <div className="form-grid" style={{ marginBottom: '1rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Company Name</label>
                                    <input
                                        type="text"
                                        value={exp.company}
                                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                        className="form-input"
                                        placeholder="Google Inc."
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Position Title</label>
                                    <input
                                        type="text"
                                        value={exp.position}
                                        onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                                        className="form-input"
                                        placeholder="Senior Software Engineer"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Start Date</label>
                                    <input
                                        type="text"
                                        value={exp.startDate}
                                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                                        className="form-input"
                                        placeholder="Jan 2020"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">End Date</label>
                                    <input
                                        type="text"
                                        value={exp.endDate}
                                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                                        className="form-input"
                                        placeholder="Present"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Main Responsibilities</label>
                                <textarea
                                    value={exp.responsibilities}
                                    onChange={(e) => updateExperience(exp.id, 'responsibilities', e.target.value)}
                                    rows="3"
                                    className="form-textarea"
                                    placeholder="Describe your main responsibilities and achievements..."
                                />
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
        <div className="experience">
            <div className="section-header">
                <div className="section-title-wrapper">
                    <Briefcase className="section-icon" />
                    <h2 className="section-title">Professional Experience</h2>
                </div>
                <button onClick={handleEdit} className="edit-btn">
                    <Edit size={16} />
                    Edit
                </button>
            </div>
            <div className="experience-display">
                {data.length > 0 ? data.map((exp) => (
                    <div key={exp.id} className="experience-item">
                        <h3>{exp.position || 'Position Title'}</h3>
                        <p className="company">{exp.company || 'Company Name'}</p>
                        <p className="date">
                            {exp.startDate || 'Start'} - {exp.endDate || 'End'}
                        </p>
                        <p className="responsibilities">
                            {exp.responsibilities || 'Job responsibilities will be displayed here...'}
                        </p>
                    </div>
                )) : (
                    <p className="no-data">No experience added yet.</p>
                )}
            </div>
        </div>
    );
};

export default Experience;