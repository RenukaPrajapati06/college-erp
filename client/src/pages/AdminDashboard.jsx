import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

const COLORS = ['#22c55e', '#ef4444'];

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const res = await API.get('/analytics/stats');
      setStats(res.data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  const pieData = [
    { name: 'Present', value: stats.attendanceOverview.present || 0 },
    { name: 'Absent', value: stats.attendanceOverview.absent || 0 }
  ];

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Welcome, {user?.name}</p>

      {/* Summary cards */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: '#f1f5f9', padding: '20px', borderRadius: '8px', flex: 1 }}>
          <h3>{stats.totalStudents}</h3>
          <p>Total Students</p>
        </div>
        <div style={{ background: '#f1f5f9', padding: '20px', borderRadius: '8px', flex: 1 }}>
          <h3>{stats.totalFaculty}</h3>
          <p>Total Faculty</p>
        </div>
        <div style={{ background: '#f1f5f9', padding: '20px', borderRadius: '8px', flex: 1 }}>
          <h3>{stats.defaulters.length}</h3>
          <p>Attendance Defaulters (&lt;75%)</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        {/* Pie chart: Overall attendance */}
        <div style={{ width: '350px' }}>
          <h4>Overall Attendance</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar chart: Attendance by subject */}
        <div style={{ width: '400px' }}>
          <h4>Attendance % by Subject</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={stats.attendanceBySubject}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="percentage" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar chart: Marks by subject */}
        <div style={{ width: '400px' }}>
          <h4>Average Marks % by Subject</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={stats.marksBySubject}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="avgPercentage" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Defaulters list */}
      <div style={{ marginTop: '30px' }}>
        <h4>Attendance Defaulters (below 75%)</h4>
        {stats.defaulters.length === 0 ? (
          <p>No defaulters — great attendance overall!</p>
        ) : (
          <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Roll No</th>
                <th>Department</th>
              </tr>
            </thead>
            <tbody>
              {stats.defaulters.map((d) => (
                <tr key={d._id}>
                  <td>{d.userId?.name}</td>
                  <td>{d.userId?.email}</td>
                  <td>{d.rollNumber}</td>
                  <td>{d.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;