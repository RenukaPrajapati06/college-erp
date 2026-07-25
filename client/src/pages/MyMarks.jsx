import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const MyMarks = () => {
  const [records, setRecords] = useState([]);

  const fetchMarks = async () => {
    try {
      const res = await API.get('/marks/my-marks');
      setRecords(res.data.records);
    } catch (error) {
      toast.error('Failed to load marks');
    }
  };

  useEffect(() => {
    fetchMarks();
  }, []);

  return (
    <div>
      <h2>My Marks</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%', marginTop: '20px' }}>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Exam Type</th>
            <th>Marks Obtained</th>
            <th>Total Marks</th>
            <th>Percentage</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r._id}>
              <td>{r.subject}</td>
              <td>{r.examType}</td>
              <td>{r.marksObtained}</td>
              <td>{r.totalMarks}</td>
              <td>{((r.marksObtained / r.totalMarks) * 100).toFixed(2)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyMarks;