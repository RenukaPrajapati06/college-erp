import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const ManageAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissions, setSubmissions] = useState([]);

  const fetchAssignments = async () => {
    try {
      const res = await API.get('/assignments/all');
      setAssignments(res.data);
    } catch (error) {
      toast.error('Failed to load assignments');
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/assignments/create', { title, description, subject, dueDate });
      toast.success('Assignment created successfully');
      setTitle(''); setDescription(''); setSubject(''); setDueDate('');
      fetchAssignments();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create assignment');
    }
  };

  const viewSubmissions = async (assignment) => {
    setSelectedAssignment(assignment);
    try {
      const res = await API.get(`/assignments/submissions/${assignment._id}`);
      setSubmissions(res.data);
    } catch (error) {
      toast.error('Failed to load submissions');
    }
  };

  return (
    <div>
      <h2>Manage Assignments</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', display: 'grid', gap: '10px', maxWidth: '500px' }}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
        <input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} required />
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
        <button type="submit">Create Assignment</button>
      </form>

      <h3>All Assignments</h3>
      {assignments.map((a) => (
        <div key={a._id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px' }}>
          <h4>{a.title}</h4>
          <p>{a.description}</p>
          <p><strong>Subject:</strong> {a.subject} | <strong>Due:</strong> {new Date(a.dueDate).toLocaleDateString()}</p>
          <button onClick={() => viewSubmissions(a)}>View Submissions</button>
        </div>
      ))}

      {selectedAssignment && (
        <div style={{ marginTop: '30px' }}>
          <h3>Submissions for: {selectedAssignment.title}</h3>
          {submissions.length === 0 && <p>No submissions yet.</p>}
          {submissions.map((s) => (
            <div key={s._id} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '8px' }}>
              <p><strong>{s.studentId?.userId?.name}</strong> ({s.studentId?.userId?.email})</p>
              <a href={s.submittedFileUrl} target="_blank" rel="noreferrer">View Submitted File</a>
              <p>Status: {s.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageAssignments;