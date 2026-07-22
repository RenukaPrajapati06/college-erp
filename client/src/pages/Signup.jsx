import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../api/axios';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'student', phone: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/signup', formData);
      toast.success('Signup successful, please login');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px' }}>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required
          style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required
          style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required
          style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <input name="phone" placeholder="Phone" onChange={handleChange}
          style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
        <select name="role" onChange={handleChange} value={formData.role}
          style={{ width: '100%', padding: '10px', marginBottom: '10px' }}>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" style={{ width: '100%', padding: '10px' }}>
          Signup
        </button>
      </form>
    </div>
  );
};

export default Signup;