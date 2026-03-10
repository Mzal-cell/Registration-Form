import React, { useState } from 'react';


const RegistrationForm = () => {
  // 1. State Management
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // 2. Input Changes (Controlled Components)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    setSubmitted(false); // Hide success message if user starts typing again
  };

  // 3. Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('User Registered:', formData);
    setSubmitted(true);
    
    // Reset form
    setFormData({ name: '', email: '', password: '' });
  };

  // 4. Logic for Button State
  const isFormIncomplete = !formData.name || !formData.email || !formData.password;

  return (
    <div style={styles.container}>
      <h2>Registration Form</h2>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>

        <div style={styles.inputGroup}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>

        <div style={styles.inputGroup}>
          <label>Password:</label>
          <div style={styles.passwordWrapper}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              style={styles.toggleBtn}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button type="submit" disabled={isFormIncomplete} style={styles.submitBtn}>
          Register
        </button>
      </form>

      {/* Conditional Rendering for Success Message */}
      {submitted && (
        <p style={styles.successMsg}>✅ Registration successful!</p>
      )}

      <hr />

      {/* Live Preview Section */}
      <div style={styles.preview}>
        <h3>Live Preview</h3>
        <p><strong>Name:</strong> {formData.name || "..."}</p>
        <p><strong>Email:</strong> {formData.email || "..."}</p>
        <p><strong>Password:</strong> {showPassword ? formData.password : "••••••••"}</p>
      </div>
    </div>
  );
};

// Styling
const styles = {
  container: { maxWidth: '450px', margin: '20px auto', fontFamily: 'Arial', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#a4ad70' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  inputGroup: { display: 'flex', flexDirection: 'column', textAlign: 'left' },
  passwordWrapper: { display: 'flex', gap: '5px' },
  toggleBtn: { padding: '5px', fontSize: '12px', cursor: 'pointer' },
  submitBtn: { padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  successMsg: { color: 'green', fontWeight: 'bold', marginTop: '10px' },
  preview: { marginTop: '20px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px' }
};

export default RegistrationForm;