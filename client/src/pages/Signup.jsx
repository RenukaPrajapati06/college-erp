import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../api/axios';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'student', phone: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/auth/signup', formData);
      toast.success('Signup successful, please login');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">Create account</h2>
        <p className="text-slate-500 mb-6">Join the College ERP system</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" placeholder="Full name" onChange={handleChange} required className={inputClass} />
          <input name="email" type="email" placeholder="Email" onChange={handleChange} required className={inputClass} />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} required className={inputClass} />
          <input name="phone" placeholder="Phone" onChange={handleChange} className={inputClass} />
          <select name="role" onChange={handleChange} value={formData.role} className={inputClass}>
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="admin">Admin</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Signup'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{' '}
          <a href="/login" className="text-blue-600 font-medium hover:underline">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;