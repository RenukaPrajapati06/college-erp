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
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Manage Assignments</h2>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 grid gap-4 mb-8 max-w-lg">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-medium transition">
          Create Assignment
        </button>
      </form>

      <h3 className="font-semibold text-slate-800 mb-3">All Assignments</h3>
      <div className="space-y-4 max-w-2xl">
        {assignments.map((a) => (
          <div key={a._id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
            <h4 className="font-semibold text-slate-800">{a.title}</h4>
            <p className="text-slate-600 mt-1">{a.description}</p>
            <p className="text-sm text-slate-500 mt-2">
              <strong>Subject:</strong> {a.subject} | <strong>Due:</strong> {new Date(a.dueDate).toLocaleDateString()}
            </p>
            <button
              onClick={() => viewSubmissions(a)}
              className="mt-3 text-blue-600 hover:text-blue-800 font-medium text-sm"
            >
              View Submissions
            </button>
          </div>
        ))}
      </div>

      {selectedAssignment && (
        <div className="mt-8">
          <h3 className="font-semibold text-slate-800 mb-3">Submissions for: {selectedAssignment.title}</h3>
          {submissions.length === 0 && <p className="text-slate-400">No submissions yet.</p>}
          <div className="space-y-3 max-w-2xl">
            {submissions.map((s) => (
              <div key={s._id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
                <p className="font-medium text-slate-800">{s.studentId?.userId?.name} <span className="text-slate-400 text-sm">({s.studentId?.userId?.email})</span></p>
                <a href={s.submittedFileUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline text-sm">
                  View Submitted File
                </a>
                <p className="text-sm text-slate-500 mt-1">Status: {s.status}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageAssignments;