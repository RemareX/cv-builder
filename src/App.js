import React, { useState } from 'react';
import PersonalInfo from './components/PersonalInfo';
import Education from './components/Education';
import Experience from './components/Experience';
import CVDisplay from './components/CVDisplay';
import './styles/App.css';

const App = () => {
  const [personalInfo, setPersonalInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);

  const [editingStates, setEditingStates] = useState({
    personal: true,
    education: false,
    experience: false
  });

  const setPersonalEditing = (isEditing) => {
    setEditingStates({ ...editingStates, personal: isEditing });
  };

  const setEducationEditing = (isEditing) => {
    setEditingStates({ ...editingStates, education: isEditing });
  };

  const setExperienceEditing = (isEditing) => {
    setEditingStates({ ...editingStates, experience: isEditing });
  };

  return (
    <div className="app">
      <div className="app-container">
        <div className="app-header">
          <h1 className="app-title">CV Builder</h1>
          <p className="app-subtitle">Create your professional resume with ease</p>
        </div>

        <PersonalInfo
          data={personalInfo}
          onUpdate={setPersonalInfo}
          isEditing={editingStates.personal}
          setIsEditing={setPersonalEditing}
        />

        <Education
          data={education}
          onUpdate={setEducation}
          isEditing={editingStates.education}
          setIsEditing={setEducationEditing}
        />

        <Experience
          data={experience}
          onUpdate={setExperience}
          isEditing={editingStates.experience}
          setIsEditing={setExperienceEditing}
        />

        <CVDisplay
          personalInfo={personalInfo}
          education={education}
          experience={experience}
        />
      </div>
    </div>
  );
};

export default App;