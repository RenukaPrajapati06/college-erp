import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const MarkAttendance = () => {
  const [students, setStudents] = useState([]);
  const [subject, setSubject] = useState('');
  const [date, setDate] = useState('');
  const [attendance, setAttendance] = useState({}); // { studentId: 'present'/'absent' }

  const fetchStudents = async () => {
    try {
      const res = await API.get('/attendance/students-list');
      setStudents(res.data);
    } catch (error) {
      toast.error('Failed to load students');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleStatusChange = (studentId, status) => {
    setAttendance({ ...attendance, [studentId]: status });
  };

  const handleSubmit = async () => {
    if (!subject || !date) {
      toast.error('Please enter subject and date');
      return;
    }

    const records = students.map((s) => ({
      studentId: s._id,
      status: attendance[s._id] || 'absent'
    }));

    try {
      await API.post('/attendance/mark', { subject, date, records });
      toast.success('Attendance marked successfully');
      setAttendance({});
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to mark attendance');
    }
  };

  return (
    <div>
      <h2>Mark Attendance</h2>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Present</th>
            <th>Absent</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.userId?.name}</td>
              <td>{s.rollNumber}</td>
              <td>
                <input
                  type="radio"
                  name={`att-${s._id}`}
                  checked={attendance[s._id] === 'present'}
                  onChange={() => handleStatusChange(s._id, 'present')}
                />
              </td>
              <td>
                <input
                  type="radio"
                  name={`att-${s._id}`}
                  checked={attendance[s._id] === 'absent'}
                  onChange={() => handleStatusChange(s._id, 'absent')}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleSubmit} style={{ marginTop: '20px', padding: '10px 20px' }}>
        Submit Attendance
      </button>
    </div>
  );
};

export default MarkAttendance;