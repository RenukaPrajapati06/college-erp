import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const MyAttendance = () => {
  const [data, setData] = useState(null);

  const fetchAttendance = async () => {
    try {
      const res = await API.get('/attendance/my-attendance');
      setData(res.data);
    } catch (error) {
      toast.error('Failed to load attendance');
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  if (!data) return <p className="text-slate-500">Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">My Attendance</h2>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 max-w-md mb-6">
        <h3 className="text-3xl font-bold text-blue-600">{data.percentage}%</h3>
        <p className="text-slate-500 text-sm mt-1">Overall attendance ({data.present}/{data.total} classes)</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-2xl">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.records.map((r) => (
              <tr key={r._id} className="border-t border-slate-100">
                <td className="px-4 py-3">{new Date(r.date).toLocaleDateString()}</td>
                <td className="px-4 py-3">{r.subject}</td>
                <td className={`px-4 py-3 font-medium ${r.status === 'present' ? 'text-green-600' : 'text-red-600'}`}>
                  {r.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyAttendance;