import React, { useState } from 'react';
import axios from 'axios';

const PostJob = () => {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    salary: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/jobs', formData);
      alert('Job posted successfully!');
      setFormData({
        title: '',
        company: '',
 location: '',
        description: '',
        salary: ''
      });
    } catch (error) {
      console.error('Error posting job:', error);
      alert('Failed to post job.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" value={formData.title} onChange={handleChange} placeholder="Job Title" required />
      <input name="company" value={formData.company} onChange={handleChange} placeholder="Company Name" required />
      <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" required />
      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Job Description" required />
      <input name="salary" value={formData.salary} onChange={handleChange} placeholder="Salary" required />
      <button type="submit">Post Job</button>
    </form>
  );
};

export default PostJob;
