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
      <h2>Notices</h2>

      {canPost && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '30px', display: 'grid', gap: '10px', maxWidth: '500px' }}>
          <input
            placeholder="Notice Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={3}
          />
          <select value={targetRole} onChange={(e) => setTargetRole(e.target.value)}>
            <option value="all">Everyone</option>
            <option value="student">Students only</option>
            <option value="faculty">Faculty only</option>
          </select>
          <button type="submit">Post Notice</button>
        </form>
      )}

      <div>
        {notices.length === 0 && <p>No notices yet.</p>}
        {notices.map((n) => (
          <div key={n._id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h4 style={{ margin: 0 }}>{n.title}</h4>
              <span style={{ fontSize: '12px', color: '#666' }}>
                {new Date(n.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p style={{ margin: '8px 0' }}>{n.description}</p>
            <small style={{ color: '#666' }}>
              Posted by: {n.postedBy?.name} ({n.postedBy?.role}) — Target: {n.targetRole}
            </small>
            {(user?.role === 'admin' || n.postedBy?._id === user?.id) && (
              <div style={{ marginTop: '8px' }}>
                <button onClick={() => handleDelete(n._id)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notices;