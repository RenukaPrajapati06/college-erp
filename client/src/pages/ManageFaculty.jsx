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
      <h2>Manage Faculty</h2>
      <button onClick={() => setShowForm(!showForm)} style={{ marginBottom: '20px', padding: '8px 16px' }}>
        {showForm ? 'Cancel' : '+ Add Faculty'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '30px', display: 'grid', gap: '10px', maxWidth: '400px' }}>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
          <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
          <input name="department" placeholder="Department" value={formData.department} onChange={handleChange} required />
          <input name="subjectsAssigned" placeholder="Subjects (comma separated)" value={formData.subjectsAssigned} onChange={handleChange} />
          <input name="designation" placeholder="Designation" value={formData.designation} onChange={handleChange} />
          <button type="submit">Save Faculty</button>
        </form>
      )}

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <input
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          style={{ flex: 1, padding: '8px' }}
        />
        <select
          value={departmentFilter}
          onChange={(e) => { setDepartmentFilter(e.target.value); setCurrentPage(1); }}
          style={{ padding: '8px' }}
        >
          <option value="">All Departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Subjects</th>
            <th>Designation</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedFaculty.length === 0 && (
            <tr><td colSpan="6" style={{ textAlign: 'center' }}>No faculty found</td></tr>
          )}
          {paginatedFaculty.map((f) => (
            <tr key={f._id}>
              <td>{f.userId?.name}</td>
              <td>{f.userId?.email}</td>
              <td>{f.department}</td>
              <td>{f.subjectsAssigned?.join(', ')}</td>
              <td>{f.designation}</td>
              <td>
                <button onClick={() => handleDelete(f._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div style={{ marginTop: '15px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}>Previous</button>
          <span>Page {currentPage} of {totalPages}</span>
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)}>Next</button>
        </div>
      )}
    </div>
  );
};

export default ManageFaculty;