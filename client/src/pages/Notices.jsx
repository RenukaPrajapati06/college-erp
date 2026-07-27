import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Notices = () => {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetRole, setTargetRole] = useState('all');

  const fetchNotices = async () => {
    try {
      const res = await API.get('/notices/view');
      setNotices(res.data);
    } catch (error) {
      toast.error('Failed to load notices');
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/notices/create', { title, description, targetRole });
      toast.success('Notice posted successfully');
      setTitle('');
      setDescription('');
      fetchNotices();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to post notice');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this notice?')) return;
    try {
      await API.delete(`/notices/${id}`);
      toast.success('Notice deleted');
      fetchNotices();
    } catch (error) {
      toast.error('Failed to delete notice');
    }
  };

  const canPost = user?.role === 'admin' || user?.role === 'faculty';

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Notices</h2>

      {canPost && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 grid gap-4 mb-6 max-w-lg">
          <input
            placeholder="Notice Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={3}
            className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Everyone</option>
            <option value="student">Students only</option>
            <option value="faculty">Faculty only</option>
          </select>
          <button type="submit" className="bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-medium transition">
            Post Notice
          </button>
        </form>
      )}

      <div className="space-y-4 max-w-2xl">
        {notices.length === 0 && <p className="text-slate-400">No notices yet.</p>}
        {notices.map((n) => (
          <div key={n._id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
            <div className="flex justify-between items-start">
              <h4 className="font-semibold text-slate-800">{n.title}</h4>
              <span className="text-xs text-slate-400">
                {new Date(n.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-slate-600 mt-2">{n.description}</p>
            <p className="text-xs text-slate-400 mt-3">
              Posted by: {n.postedBy?.name} ({n.postedBy?.role}) — Target: {n.targetRole}
            </p>
            {(user?.role === 'admin' || n.postedBy?._id === user?.id) && (
              <button
                onClick={() => handleDelete(n._id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium mt-3"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notices;