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
      <h2>Manage Timetable</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
        <input placeholder="Semester" value={semester} onChange={(e) => setSemester(e.target.value)} />
        <input placeholder="Section" value={section} onChange={(e) => setSection(e.target.value)} />
        <button onClick={fetchTimetable}>Load</button>
      </div>

      <h3>Add / Update Day</h3>
      <select value={day} onChange={(e) => setDay(e.target.value)} style={{ marginBottom: '10px' }}>
        {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
      </select>

      {periods.map((p, i) => (
        <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '8px' }}>
          <input
            placeholder="Time (e.g. 9:00-10:00)"
            value={p.time}
            onChange={(e) => handlePeriodChange(i, 'time', e.target.value)}
          />
          <input
            placeholder="Subject"
            value={p.subject}
            onChange={(e) => handlePeriodChange(i, 'subject', e.target.value)}
          />
        </div>
      ))}

      <button onClick={addPeriodRow} style={{ marginRight: '10px' }}>+ Add Period</button>
      <button onClick={handleSubmit}>Save Day</button>

      <h3 style={{ marginTop: '30px' }}>Current Timetable</h3>
      {entries.map((entry) => (
        <div key={entry._id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
          <strong>{entry.day}</strong>
          <button onClick={() => handleDelete(entry._id)} style={{ float: 'right' }}>Delete</button>
          <ul>
            {entry.periods.map((p, i) => (
              <li key={i}>{p.time} — {p.subject}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default ManageTimetable;