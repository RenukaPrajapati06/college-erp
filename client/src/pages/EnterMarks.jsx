import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const EnterMarks = () => {
  const [students, setStudents] = useState([]);
  const [subject, setSubject] = useState('');
  const [examType, setExamType] = useState('mid');
  const [totalMarks, setTotalMarks] = useState('');
  const [marksData, setMarksData] = useState({}); // { studentId: marksObtained }

  const fetchStudents = async () => {
    try {
      const res = await API.get('/marks/students-list');
      setStudents(res.data);
    } catch (error) {
      toast.error('Failed to load students');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleMarksChange = (studentId, value) => {
    setMarksData({ ...marksData, [studentId]: value });
  };

  const handleSubmit = async () => {
    if (!subject || !totalMarks) {
      toast.error('Please enter subject and total marks');
      return;
    }

    const records = students
      .filter((s) => marksData[s._id] !== undefined && marksData[s._id] !== '')
      .map((s) => ({
        studentId: s._id,
        marksObtained: Number(marksData[s._id])
      }));

    if (records.length === 0) {
      toast.error('Enter marks for at least one student');
      return;
    }

    try {
      await API.post('/marks/add', { subject, examType, totalMarks: Number(totalMarks), records });
      toast.success('Marks added successfully');
      setMarksData({});
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add marks');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Enter Marks</h2>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={examType}
          onChange={(e) => setExamType(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="mid">Mid</option>
          <option value="final">Final</option>
          <option value="assignment">Assignment</option>
        </select>
        <input
          type="number"
          placeholder="Total Marks"
          value={totalMarks}
          onChange={(e) => setTotalMarks(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-32"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-2xl">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Roll No</th>
              <th className="px-4 py-3">Marks Obtained</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="border-t border-slate-100">
                <td className="px-4 py-3">{s.userId?.name}</td>
                <td className="px-4 py-3">{s.rollNumber}</td>
                <td className="px-4 py-3">
                  <input
                    type="number"
                    className="w-20 px-2 py-1 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={marksData[s._id] || ''}
                    onChange={(e) => handleMarksChange(s._id, e.target.value)}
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
        Submit Marks
      </button>
    </div>
  );
};

export default EnterMarks;