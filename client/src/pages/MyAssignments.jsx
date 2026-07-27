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
      <h2 className="text-2xl font-bold text-slate-800 mb-6">My Assignments</h2>
      <div className="space-y-4 max-w-2xl">
        {assignments.map((a) => (
          <div key={a._id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
            <h4 className="font-semibold text-slate-800">{a.title}</h4>
            <p className="text-slate-600 mt-1">{a.description}</p>
            <p className="text-sm text-slate-500 mt-2">
              <strong>Subject:</strong> {a.subject} | <strong>Due:</strong> {new Date(a.dueDate).toLocaleDateString()}
            </p>

        <div className="flex items-center gap-3 mt-4">
              <input
                type="file"
                onChange={(e) => handleFileChange(a._id, e.target.files[0])}
                className="text-sm text-slate-600
                  file:mr-3 file:py-2 file:px-4
                  file:rounded-lg file:border-0
                  file:text-sm file:font-medium
                  file:bg-slate-100 file:text-slate-700
                  hover:file:bg-slate-200
                  border border-slate-300 rounded-lg px-1 py-1"
              />
              <button
                onClick={() => handleSubmit(a._id)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Submit
              </button>
            </div>   
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAssignments;