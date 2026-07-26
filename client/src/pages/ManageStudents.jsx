import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '',
    rollNumber: '', department: '', semester: '', section: '', admissionYear: ''
  });

  // Search / filter / pagination states
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const fetchStudents = async () => {
    try {
      const res = await API.get('/admin/students');
      setStudents(res.data);
    } catch (error) {
      toast.error('Failed to load students');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/admin/students', formData);
      toast.success('Student added successfully');
      setShowForm(false);
      setFormData({ name: '', email: '', password: '', phone: '', rollNumber: '', department: '', semester: '', section: '', admissionYear: '' });
      fetchStudents();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add student');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    try {
      await API.delete(`/admin/students/${id}`);
      toast.success('Student deleted');
      fetchStudents();
    } catch (error) {
      toast.error('Failed to delete student');
    }
  };

  // Filter students by search term (name or roll number) and department
  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = departmentFilter ? s.department === departmentFilter : true;
    return matchesSearch && matchesDept;
  });

  // Unique department list for filter dropdown
  const departments = [...new Set(students.map((s) => s.department).filter(Boolean))];

  // Pagination logic
  const totalPages = Math.ceil(filteredStudents.length / rowsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    <div>
      <h2>Manage Students</h2>
      <button onClick={() => setShowForm(!showForm)} style={{ marginBottom: '20px', padding: '8px 16px' }}>
        {showForm ? 'Cancel' : '+ Add Student'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '30px', display: 'grid', gap: '10px', maxWidth: '400px' }}>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
          <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
          <input name="rollNumber" placeholder="Roll Number" value={formData.rollNumber} onChange={handleChange} required />
          <input name="department" placeholder="Department" value={formData.department} onChange={handleChange} required />
          <input name="semester" type="number" placeholder="Semester" value={formData.semester} onChange={handleChange} required />
          <input name="section" placeholder="Section" value={formData.section} onChange={handleChange} />
          <input name="admissionYear" type="number" placeholder="Admission Year" value={formData.admissionYear} onChange={handleChange} />
          <button type="submit">Save Student</button>
        </form>
      )}

      {/* Search + Filter bar */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <input
          placeholder="Search by name or roll number..."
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
            <th>Roll No</th>
            <th>Department</th>
            <th>Semester</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedStudents.length === 0 && (
            <tr><td colSpan="6" style={{ textAlign: 'center' }}>No students found</td></tr>
          )}
          {paginatedStudents.map((s) => (
            <tr key={s._id}>
              <td>{s.userId?.name}</td>
              <td>{s.userId?.email}</td>
              <td>{s.rollNumber}</td>
              <td>{s.department}</td>
              <td>{s.semester}</td>
              <td>
                <button onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div style={{ marginTop: '15px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Previous
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ManageStudents;