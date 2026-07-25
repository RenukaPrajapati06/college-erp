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
      <h2>Enter Marks</h2>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <select value={examType} onChange={(e) => setExamType(e.target.value)}>
          <option value="mid">Mid</option>
          <option value="final">Final</option>
          <option value="assignment">Assignment</option>
        </select>
        <input
          type="number"
          placeholder="Total Marks"
          value={totalMarks}
          onChange={(e) => setTotalMarks(e.target.value)}
        />
      </div>

      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Marks Obtained</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.userId?.name}</td>
              <td>{s.rollNumber}</td>
              <td>
                <input
                  type="number"
                  style={{ width: '80px' }}
                  value={marksData[s._id] || ''}
                  onChange={(e) => handleMarksChange(s._id, e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleSubmit} style={{ marginTop: '20px', padding: '10px 20px' }}>
        Submit Marks
      </button>
    </div>
  );
};

export default EnterMarks;