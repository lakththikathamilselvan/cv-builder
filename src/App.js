import React, { useState } from 'react';

function App() {

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    university: '',
    objective: '',
    skills: '',
    degree: 'BSc IT', 
    year: '2026' 
  });

  const [showCV, setShowCV] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
     ...prev,
      [name]: value,
    }));
  };

  // Point 5, 6, 7: Submit, validate, generate
  const handleSubmit = (e) => {
    e.preventDefault();

    // Point 7: Check if empty
    if (
     !formData.fullName ||
     !formData.email ||
     !formData.phone ||
     !formData.university ||
     !formData.objective ||
     !formData.skills ||
     !formData.year
    ) {
      alert('Please fill all the fields!');
      return;
    }

    setShowCV(true);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1>React CV Builder</h1>

      {!showCV? (
        // Point 1, 4: Form
        <form onSubmit={handleSubmit}>
          <h3>Enter Your Details</h3>

          <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} style={inputStyle} />
          <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} style={inputStyle} />
          <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} style={inputStyle} />
          <input name="university" placeholder="University" value={formData.university} onChange={handleChange} style={inputStyle} />
          
          {/* Point 10: Year field added */}
          <input name="year" placeholder="Year" value={formData.year} onChange={handleChange} style={inputStyle} />
          
          <textarea name="objective" placeholder="Objective" value={formData.objective} onChange={handleChange} style={{...inputStyle, height: '80px'}} />
          <input name="skills" placeholder="Skills - comma separated, ex: React, JavaScript" value={formData.skills} onChange={handleChange} style={inputStyle} />

          {/* Point 8: Dropdown */}
          <label>Degree:</label>
          <select name="degree" value={formData.degree} onChange={handleChange} style={inputStyle}>
            <option>BSc IT</option>
            <option>BSc SE</option>
            <option>BSc CS</option>
          </select>

          {/* Point 5, 7: Submit Button */}
          <button type="submit" style={buttonStyle}>Generate CV</button>
        </form>
      ) : (
        // Point 5: Generate CV Preview
        <div style={cvStyle}>
          <h2 style={{ textAlign: 'center', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
            CURRICULUM VITAE
          </h2>
          
          <p><b>Name:</b> {formData.fullName}</p>
          <p><b>Email:</b> {formData.email}</p>
          <p><b>Phone:</b> {formData.phone}</p>
          <p><b>University:</b> {formData.university}</p>

          <h3>Objective</h3>
          <p style={{ borderBottom: '1px dashed #ccc', paddingBottom: '10px' }}>
            {formData.objective}
          </p>

          {/* Point 6 & 9: Skills in ORDERED LIST */}
          <h3>Skills</h3>
          <ol>
            {formData.skills.split(',').map((skill, index) => (
              skill.trim() && <li key={index}>{skill.trim()}</li>
            ))}
          </ol>

          {/* Point 10: Table for degree qualification */}
          <h3>Qualification</h3>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Qualification</th>
                <th style={thStyle}>Institute</th>
                <th style={thStyle}>Year</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>{formData.degree}</td>
                <td style={tdStyle}>{formData.university}</td>
                <td style={tdStyle}>{formData.year}</td>
              </tr>
            </tbody>
          </table>

          <button onClick={() => setShowCV(false)} style={buttonStyle}>Edit Again</button>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  display: 'block',
  width: '100%',
  padding: '10px',
  margin: '10px 0',
  boxSizing: 'border-box',
  border: '1px solid #ccc',
  borderRadius: '4px'
};

const buttonStyle = {
  background: '#007bff',
  color: 'white',
  padding: '12px 20px',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '16px',
  marginTop: '10px'
};

const cvStyle = {
  border: '1px solid #ccc',
  padding: '30px',
  background: 'white',
  boxShadow: '0 0 10px rgba(0,0,0,0.1)'
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: '10px'
};

const thStyle = {
  border: '1px solid #333',
  padding: '8px',
  background: '#f2f2f2',
  textAlign: 'left'
};

const tdStyle = {
  border: '1px solid #333',
  padding: '8px'
};

export default App;