import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const ManageFaculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '',
    department: '', subjectsAssigned: '', designation: ''
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const fetchFaculty = async () => {
    try {
      const res = await API.get('/admin/faculty');
      setFaculty(res.data);
    } catch (error) {
      toast.error('Failed to load faculty');
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        subjectsAssigned: formData.subjectsAssigned.split(',').map(s => s.trim())
      };
      await API.post('/admin/faculty', payload);
      toast.success('Faculty added successfully');
      setShowForm(false);
      setFormData({ name: '', email: '', password: '', phone: '', department: '', subjectsAssigned: '', designation: '' });
      fetchFaculty();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add faculty');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this faculty member?')) return;
    try {
      await API.delete(`/admin/faculty/${id}`);
      toast.success('Faculty deleted');
      fetchFaculty();
    } catch (error) {
      toast.error('Failed to delete faculty');
    }
  };

  const filteredFaculty = faculty.filter((f) => {
    const matchesSearch = f.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = departmentFilter ? f.department === departmentFilter : true;
    return matchesSearch && matchesDept;
  });

  const departments = [...new Set(faculty.map((f) => f.department).filter(Boolean))];

  const totalPages = Math.ceil(filteredFaculty.length / rowsPerPage);
  const paginatedFaculty = filteredFaculty.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Manage Faculty</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
        >
          {showForm ? 'Cancel' : '+ Add Faculty'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 grid grid-cols-2 gap-4 mb-6 max-w-2xl">
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="department" placeholder="Department" value={formData.department} onChange={handleChange} required className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="subjectsAssigned" placeholder="Subjects (comma separated)" value={formData.subjectsAssigned} onChange={handleChange} className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input name="designation" placeholder="Designation" value={formData.designation} onChange={handleChange} className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 col-span-2" />
          <button type="submit" className="col-span-2 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-medium transition">
            Save Faculty
          </button>
        </form>
      )}

      <div className="flex gap-3 mb-4">
        <input
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={departmentFilter}
          onChange={(e) => { setDepartmentFilter(e.target.value); setCurrentPage(1); }}
          className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Subjects</th>
              <th className="px-4 py-3">Designation</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedFaculty.length === 0 && (
              <tr><td colSpan="6" className="text-center py-6 text-slate-400">No faculty found</td></tr>
            )}
            {paginatedFaculty.map((f) => (
              <tr key={f._id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3">{f.userId?.name}</td>
                <td className="px-4 py-3">{f.userId?.email}</td>
                <td className="px-4 py-3">{f.department}</td>
                <td className="px-4 py-3">{f.subjectsAssigned?.join(', ')}</td>
                <td className="px-4 py-3">{f.designation}</td>
                <td className="px-4 py-3">
                  <button onClick={() => handleDelete(f._id)} className="text-red-600 hover:text-red-800 font-medium">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex gap-3 items-center mt-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-sm text-slate-600">Page {currentPage} of {totalPages}</span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ManageFaculty;