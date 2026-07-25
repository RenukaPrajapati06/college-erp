import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const MyAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [files, setFiles] = useState({}); // { assignmentId: File }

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

  const handleFileChange = (assignmentId, file) => {
    setFiles({ ...files, [assignmentId]: file });
  };

  const handleSubmit = async (assignmentId) => {
    const file = files[assignmentId];
    if (!file) {
      toast.error('Please select a file first');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('assignmentId', assignmentId);

    try {
      await API.post('/assignments/submit', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Assignment submitted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit');
    }
  };

  return (
    <div>
      <h2>My Assignments</h2>
      {assignments.map((a) => (
        <div key={a._id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px' }}>
          <h4>{a.title}</h4>
          <p>{a.description}</p>
          <p><strong>Subject:</strong> {a.subject} | <strong>Due:</strong> {new Date(a.dueDate).toLocaleDateString()}</p>

          <input
            type="file"
            onChange={(e) => handleFileChange(a._id, e.target.files[0])}
          />
          <button onClick={() => handleSubmit(a._id)} style={{ marginLeft: '10px' }}>
            Submit
          </button>
        </div>
      ))}
    </div>
  );
};

export default MyAssignments;