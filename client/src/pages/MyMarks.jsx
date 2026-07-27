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
      <h2 className="text-2xl font-bold text-slate-800 mb-6">My Marks</h2>
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-3xl">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Exam Type</th>
              <th className="px-4 py-3">Marks Obtained</th>
              <th className="px-4 py-3">Total Marks</th>
              <th className="px-4 py-3">Percentage</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 && (
              <tr><td colSpan="5" className="text-center py-6 text-slate-400">No marks recorded yet</td></tr>
            )}
            {records.map((r) => (
              <tr key={r._id} className="border-t border-slate-100">
                <td className="px-4 py-3">{r.subject}</td>
                <td className="px-4 py-3">{r.examType}</td>
                <td className="px-4 py-3">{r.marksObtained}</td>
                <td className="px-4 py-3">{r.totalMarks}</td>
                <td className="px-4 py-3 font-medium text-blue-600">
                  {((r.marksObtained / r.totalMarks) * 100).toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyMarks;