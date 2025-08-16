import React, { useState } from 'react';
import { Mail, Phone, GraduationCap, Briefcase, Eye } from 'lucide-react';
import '../styles/CVDisplay.css';

const CVDisplay = ({ personalInfo, education, experience }) => {
    const [showPreview, setShowPreview] = useState(false);

    if (!showPreview) {
        return (
            <div className="cv-display">
                <div className="cv-preview-prompt">
                    <h2>CV Preview</h2>
                    <p>Click below to see your CV in a professional format</p>
                    <button
                        onClick={() => setShowPreview(true)}
                        className="view-cv-btn"
                    >
                        <Eye size={20} />
                        View CV Preview
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="cv-display">
            <div className="cv-content">
                <div className="cv-header">
                    <h2 className="cv-title">Curriculum Vitae</h2>
                    <button
                        onClick={() => setShowPreview(false)}
                        className="close-btn"
                    >
                        Close Preview
                    </button>
                </div>

                {/* Personal Information */}
                <div className="cv-personal">
                    <h1 className="cv-name">
                        {personalInfo.name || 'Your Name'}
                    </h1>
                    <div className="cv-contact">
                        <div className="cv-contact-item">
                            <Mail size={16} />
                            <span>{personalInfo.email || 'your.email@example.com'}</span>
                        </div>
                        <div className="cv-contact-item">
                            <Phone size={16} />
                            <span>{personalInfo.phone || '+1 (555) 123-4567'}</span>
                        </div>
                    </div>
                </div>

                {/* Education */}
                {education.length > 0 && (
                    <div className="cv-section">
                        <h2 className="cv-section-title">
                            <GraduationCap className="education-icon" />
                            Education
                        </h2>
                        <div className="cv-entries">
                            {education.map((edu) => (
                                <div key={edu.id} className="cv-entry">
                                    <h3>{edu.degree}</h3>
                                    <p className="school">{edu.school}</p>
                                    <p className="date">{edu.startDate} - {edu.endDate}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Experience */}
                {experience.length > 0 && (
                    <div className="cv-section">
                        <h2 className="cv-section-title">
                            <Briefcase className="experience-icon" />
                            Professional Experience
                        </h2>
                        <div className="cv-entries">
                            {experience.map((exp) => (
                                <div key={exp.id} className="cv-entry">
                                    <h3>{exp.position}</h3>
                                    <p className="company">{exp.company}</p>
                                    <p className="date">{exp.startDate} - {exp.endDate}</p>
                                    <p className="responsibilities">{exp.responsibilities}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CVDisplay;