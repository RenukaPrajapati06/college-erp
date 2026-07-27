import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const ManageTimetable = () => {
  const [department, setDepartment] = useState('Computer Science');
  const [semester, setSemester] = useState('4');
  const [section, setSection] = useState('A');
  const [day, setDay] = useState('Monday');
  const [periods, setPeriods] = useState([{ time: '', subject: '' }]);
  const [entries, setEntries] = useState([]);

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

  const handlePeriodChange = (index, field, value) => {
    const updated = [...periods];
    updated[index][field] = value;
    setPeriods(updated);
  };

  const addPeriodRow = () => {
    setPeriods([...periods, { time: '', subject: '' }]);
  };

  const handleSubmit = async () => {
    try {
      await API.post('/timetable/create', { department, semester, section, day, periods });
      toast.success('Timetable saved successfully');
      setPeriods([{ time: '', subject: '' }]);
      fetchTimetable();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save timetable');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this timetable entry?')) return;
    try {
      await API.delete(`/timetable/${id}`);
      toast.success('Deleted');
      fetchTimetable();
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

 return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Manage Timetable</h2>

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

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-6 max-w-2xl">
        <h3 className="font-semibold text-slate-800 mb-3">Add / Update Day</h3>
        <select
          value={day}
          onChange={(e) => setDay(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 w-full"
        >
          {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>

        {periods.map((p, i) => (
          <div key={i} className="flex gap-3 mb-3">
            <input
              placeholder="Time (e.g. 9:00-10:00)"
              value={p.time}
              onChange={(e) => handlePeriodChange(i, 'time', e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              placeholder="Subject"
              value={p.subject}
              onChange={(e) => handlePeriodChange(i, 'subject', e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}

        <div className="flex gap-3 mt-2">
          <button
            onClick={addPeriodRow}
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            + Add Period
          </button>
          <button
            onClick={handleSubmit}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            Save Day
          </button>
        </div>
      </div>

      <h3 className="font-semibold text-slate-800 mb-3">Current Timetable</h3>
      <div className="space-y-3 max-w-2xl">
        {entries.map((entry) => (
          <div key={entry._id} className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-center mb-2">
              <strong className="text-slate-800">{entry.day}</strong>
              <button
                onClick={() => handleDelete(entry._id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Delete
              </button>
            </div>
            <ul className="text-slate-600 text-sm space-y-1">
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

export default ManageTimetable; 