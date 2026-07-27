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
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Mark Attendance</h2>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-2xl">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Roll No</th>
              <th className="px-4 py-3 text-center">Present</th>
              <th className="px-4 py-3 text-center">Absent</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="border-t border-slate-100">
                <td className="px-4 py-3">{s.userId?.name}</td>
                <td className="px-4 py-3">{s.rollNumber}</td>
                <td className="px-4 py-3 text-center">
                  <input
                    type="radio"
                    name={`att-${s._id}`}
                    checked={attendance[s._id] === 'present'}
                    onChange={() => handleStatusChange(s._id, 'present')}
                    className="accent-green-600 w-4 h-4"
                  />
                </td>
                <td className="px-4 py-3 text-center">
                  <input
                    type="radio"
                    name={`att-${s._id}`}
                    checked={attendance[s._id] === 'absent'}
                    onChange={() => handleStatusChange(s._id, 'absent')}
                    className="accent-red-600 w-4 h-4"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={handleSubmit}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition"
      >
        Submit Attendance
      </button>
    </div>
  );
};

export default MarkAttendance;