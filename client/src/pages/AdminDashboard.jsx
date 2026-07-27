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
  <h2 className="text-2xl font-bold text-slate-800 mb-1">Admin Dashboard</h2>
  <p className="text-slate-500 mb-6">Welcome, {user?.name}</p>

      {/* Summary cards */}
     <div className="grid grid-cols-3 gap-5 mb-8">
  <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
    <h3 className="text-3xl font-bold text-blue-600">{stats.totalStudents}</h3>
    <p className="text-slate-500 text-sm mt-1">Total Students</p>
  </div>
  <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
    <h3 className="text-3xl font-bold text-green-600">{stats.totalFaculty}</h3>
    <p className="text-slate-500 text-sm mt-1">Total Faculty</p>
  </div>
  <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
    <h3 className="text-3xl font-bold text-red-500">{stats.defaulters.length}</h3>
    <p className="text-slate-500 text-sm mt-1">Attendance Defaulters (&lt;75%)</p>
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
      <div className="mt-8">
        <h4 className="font-semibold text-slate-800 mb-3">Attendance Defaulters (below 75%)</h4>
        {stats.defaulters.length === 0 ? (
          <p className="text-slate-500">No defaulters — great attendance overall!</p>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-3xl">
            <table className="w-full text-sm">
              <thead className="bg-red-50 text-red-700 text-left">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Roll No</th>
                  <th className="px-4 py-3">Department</th>
                </tr>
              </thead>
              <tbody>
                {stats.defaulters.map((d) => (
                  <tr key={d._id} className="border-t border-slate-100">
                    <td className="px-4 py-3">{d.userId?.name}</td>
                    <td className="px-4 py-3">{d.userId?.email}</td>
                    <td className="px-4 py-3">{d.rollNumber}</td>
                    <td className="px-4 py-3">{d.department}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>   
    </div>
  );
};

export default AdminDashboard;