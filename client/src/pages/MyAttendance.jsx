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

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>My Attendance</h2>
      <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
        Overall: {data.percentage}% ({data.present}/{data.total} classes)
      </p>

      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%', marginTop: '20px' }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Subject</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.records.map((r) => (
            <tr key={r._id}>
              <td>{new Date(r.date).toLocaleDateString()}</td>
              <td>{r.subject}</td>
              <td style={{ color: r.status === 'present' ? 'green' : 'red' }}>
                {r.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyAttendance;