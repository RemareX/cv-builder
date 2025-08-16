import React, { useState } from 'react';
import { User, Mail, Phone, Edit, Save } from 'lucide-react';
import '../styles/PersonalInfo.css';

const PersonalInfo = ({ data, onUpdate, isEditing, setIsEditing }) => {
    const [formData, setFormData] = useState(data);

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(formData);
        setIsEditing(false);
    };

    const handleEdit = () => {
        setFormData(data);
        setIsEditing(true);
    };

    if (isEditing) {
        return (
            <div className="personal-info">
                <div className="section-header">
                    <div className="section-title-wrapper">
                        <User className="section-icon" />
                        <h2 className="section-title">Personal Information</h2>
                    </div>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="form-input"
                                placeholder="Enter your full name"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="form-input"
                                placeholder="your.email@example.com"
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="form-input"
                            placeholder="+1 (555) 123-4567"
                        />
                    </div>
                    <div className="btn-group">
                        <button type="submit" className="btn-primary">
                            <Save size={16} />
                            Save
                        </button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className="personal-info">
            <div className="section-header">
                <div className="section-title-wrapper">
                    <User className="section-icon" />
                    <h2 className="section-title">Personal Information</h2>
                </div>
                <button onClick={handleEdit} className="edit-btn">
                    <Edit size={16} />
                    Edit
                </button>
            </div>
            <div className="display-info">
                <p className="display-name">{data.name || 'Full Name'}</p>
                <div className="contact-info">
                    <Mail size={16} />
                    <span>{data.email || 'email@example.com'}</span>
                </div>
                <div className="contact-info">
                    <Phone size={16} />
                    <span>{data.phone || '+1 (555) 123-4567'}</span>
                </div>
            </div>
        </div>
    );
};

export default PersonalInfo;