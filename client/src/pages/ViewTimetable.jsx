import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const ViewTimetable = () => {
  const [entries, setEntries] = useState([]);
  const [department, setDepartment] = useState('Computer Science');
  const [semester, setSemester] = useState('4');
  const [section, setSection] = useState('A');

  const fetchTimetable = async () => {
    try {
      const res = await API.get('/timetable/view', { params: { department, semester, section } });
      setEntries(res.data);
    } catch (error) {
      toast.error('Failed to load timetable');
    }
  };

  useEffect(() => {
    fetchTimetable();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Timetable</h2>
      <div className="flex gap-3 mb-6">
        <input
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          placeholder="Semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-24"
        />
        <input
          placeholder="Section"
          value={section}
          onChange={(e) => setSection(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-24"
        />
        <button
          onClick={fetchTimetable}
          className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
        >
          Load
        </button>
      </div>

      {entries.length === 0 && <p className="text-slate-400">No timetable found for this selection.</p>}

      <div className="space-y-3 max-w-2xl">
        {entries.map((entry) => (
          <div key={entry._id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
            <strong className="text-slate-800">{entry.day}</strong>
            <ul className="text-slate-600 text-sm space-y-1 mt-2">
              {entry.periods.map((p, i) => (
                <li key={i}>{p.time} — {p.subject}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewTimetable;